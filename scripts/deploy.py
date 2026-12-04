#!/usr/bin/env python3
"""
NationCHAT FTP deploy tool (standard library only).

Syncs the static build (out/) to the web host over FTPS. Only files whose
content changed since the last deploy are uploaded: a manifest of SHA-256
hashes is kept on the server (.deploy-manifest.json) and compared with the
local build. Output is a one-line summary by default; add -v for per-file
lines.

Credentials and settings come from .env.deploy in the project root (never
committed; see .env.deploy.example):

    FTP_HOST=ftp.example.org
    FTP_USER=deploy@example.org
    FTP_PASS=...
    FTP_REMOTE_DIR=/public_html     # optional, default: login directory
    FTP_TLS=1                       # 1 = FTPS (encrypted), 0 = plain FTP
    FTP_TLS_VERIFY=0                # 1 = verify the certificate name
    FTP_WORKERS=3                   # parallel connections (host allows 8 per IP)

Commands (run from the project root):

    python3 scripts/deploy.py deploy               # upload changed files
    python3 scripts/deploy.py deploy --dry-run     # show the plan only
    python3 scripts/deploy.py deploy --only news/ .htaccess 'staff/*'
    python3 scripts/deploy.py deploy --force       # re-upload everything
    python3 scripts/deploy.py deploy --prune       # also delete files a
                                                   # previous deploy uploaded
                                                   # that no longer exist
    python3 scripts/deploy.py ls [remote/path] [-r]
    python3 scripts/deploy.py get remote/file [local/file]
    python3 scripts/deploy.py backup [--to DIR] [--exclude PATTERN ...]

Safety:
  * Nothing is ever deleted unless --prune is given, and --prune only removes
    files recorded in the manifest (i.e. uploaded by this tool). Server-side
    apps it never uploaded (/cstats/, /chat/, ...) cannot be touched.
  * PROTECTED paths are refused for upload and delete as an extra guard.
  * Upload order: assets, then pages, then .htaccess last, so visitors never
    get HTML that references files not uploaded yet.
  * The manifest is written after every upload batch, so an interrupted
    deploy resumes where it stopped.
"""

from __future__ import annotations

import argparse
import fnmatch
import hashlib
import io
import json
import os
import posixpath
import queue
import ssl
import sys
import threading
import time
from dataclasses import dataclass, field
from ftplib import FTP, FTP_TLS, error_perm, error_temp
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ENV_FILE = ROOT / '.env.deploy'
MANIFEST = '.deploy-manifest.json'

# Server-side folders that belong to other apps. Never uploaded to, never
# deleted, whatever the flags say.
# (Top-level names; checked against the first path segment.) /idlerpg/ is
# the live IdleRPG PHP app, so the static idlerpg page is never uploaded over it.
PROTECTED = (
    # PHP apps and data living in the web root
    'idlerpg', 'cstats', 'chat', 'apply', 'wiki', 'bnc', 'routing-com', 'status',
    'userbase', 'stuff', 'smtpmail', '.qidb',
    # WordPress (kept on the server as the rollback path)
    'wp-content', 'wp-admin', 'wp-includes', 'index.php', 'wp-config.php',
    # host-managed
    'cgi-bin', '.well-known', '.user.ini', 'php.ini', '.ftpquota', '.litespeed_flag',
)


# ----------------------------------------------------------------- config --

def load_env(path: Path) -> dict[str, str]:
    env: dict[str, str] = {}
    if not path.exists():
        sys.exit(f'error: {path.name} not found. Copy .env.deploy.example and fill it in.')
    for raw in path.read_text().splitlines():
        line = raw.strip()
        if not line or line.startswith('#') or '=' not in line:
            continue
        key, val = line.split('=', 1)
        val = val.strip()
        if len(val) >= 2 and val[0] == val[-1] and val[0] in '\'"':
            val = val[1:-1]
        env[key.strip()] = val
    # Real environment variables override the file (handy for CI).
    for k in list(env) + ['FTP_HOST', 'FTP_USER', 'FTP_PASS', 'FTP_REMOTE_DIR']:
        if os.environ.get(k):
            env[k] = os.environ[k]
    for k in ('FTP_HOST', 'FTP_USER', 'FTP_PASS'):
        if not env.get(k):
            sys.exit(f'error: {k} missing in {path.name}')
    return env


@dataclass
class Conf:
    host: str
    user: str
    password: str
    remote: str
    tls: bool
    verify: bool
    workers: int
    port: int = 21

    @classmethod
    def from_env(cls, env: dict[str, str], workers: int | None) -> 'Conf':
        return cls(
            host=env['FTP_HOST'], user=env['FTP_USER'], password=env['FTP_PASS'],
            remote=(env.get('FTP_REMOTE_DIR') or '').rstrip('/'),
            tls=env.get('FTP_TLS', '1') != '0',
            verify=env.get('FTP_TLS_VERIFY', '0') == '1',
            workers=workers or int(env.get('FTP_WORKERS', '3')),
            port=int(env.get('FTP_PORT', '21')),
        )


# ------------------------------------------------------------- connection --

def connect(c: Conf) -> FTP:
    if c.tls:
        ctx = ssl.create_default_context()
        if not c.verify:
            # Still encrypted; only the certificate name/chain is not checked
            # (shared hosts often present the server's own hostname).
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE
        ftp: FTP = FTP_TLS(context=ctx, timeout=60)
    else:
        ftp = FTP(timeout=60)
    ftp.connect(c.host, c.port)
    ftp.login(c.user, c.password)
    if c.tls:
        ftp.prot_p()  # encrypt the data channel too
    ftp.set_pasv(True)
    return ftp


def safe_quit(ftp: FTP | None):
    """Close a connection that may already have been dropped by the server
    (idle timeouts are common on shared hosts)."""
    if ftp is None:
        return
    try:
        ftp.quit()
    except Exception:
        try:
            ftp.close()
        except Exception:
            pass


def rpath(c: Conf, rel: str) -> str:
    rel = rel.lstrip('/')
    return f'{c.remote}/{rel}' if c.remote else rel


def is_protected(rel: str) -> bool:
    first = rel.lstrip('/').split('/', 1)[0]
    return first in PROTECTED


class Pool:
    """A few long-lived FTP connections shared by worker threads."""

    def __init__(self, c: Conf, size: int):
        self.c = c
        self.q: queue.Queue[FTP] = queue.Queue()
        # Shared hosts cap connections per IP (this one: 8). Take what we can
        # get instead of failing; one connection is enough to make progress.
        for i in range(size):
            try:
                self.q.put(connect(c))
            except error_temp as e:
                if i == 0:
                    raise SystemExit(f'FTP refused the connection: {e}. Another FTP client may be using all slots.')
                print(f'note: server allowed only {i} parallel connection(s) ({str(e)[:40]})')
                break
        self.dirs: set[str] = set()
        self.dir_lock = threading.Lock()

    def run(self, fn, retries: int = 3):
        ftp = self.q.get()
        try:
            for attempt in range(retries):
                try:
                    return fn(ftp)
                except error_perm:
                    raise
                except Exception:
                    if attempt == retries - 1:
                        raise
                    time.sleep(1 + attempt)
                    try:
                        ftp.close()
                    except Exception:
                        pass
                    ftp = connect(self.c)
        finally:
            self.q.put(ftp)

    def ensure_dir(self, ftp: FTP, remote_dir: str):
        if not remote_dir or remote_dir in ('.', '/'):
            return
        with self.dir_lock:
            if remote_dir in self.dirs:
                return
            parts = remote_dir.strip('/').split('/')
            cur = '/' if remote_dir.startswith('/') else ''
            for p in parts:
                cur = posixpath.join(cur, p) if cur else p
                if cur in self.dirs:
                    continue
                try:
                    ftp.mkd(cur)
                except error_perm:
                    pass  # exists
                self.dirs.add(cur)

    def close(self):
        while not self.q.empty():
            try:
                safe_quit(self.q.get_nowait())
            except queue.Empty:
                break


# --------------------------------------------------------------- manifest --

def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with p.open('rb') as f:
        for chunk in iter(lambda: f.read(1 << 16), b''):
            h.update(chunk)
    return h.hexdigest()


def local_files(src: Path) -> dict[str, dict]:
    files = {}
    for p in sorted(src.rglob('*')):
        if p.is_file() and p.name != '.DS_Store':
            rel = p.relative_to(src).as_posix()
            files[rel] = {'sha': sha256(p), 'size': p.stat().st_size}
    return files


def read_manifest(ftp: FTP, c: Conf) -> dict[str, dict]:
    buf = io.BytesIO()
    try:
        ftp.retrbinary(f'RETR {rpath(c, MANIFEST)}', buf.write)
    except error_perm:
        return {}
    try:
        return json.loads(buf.getvalue().decode()).get('files', {})
    except ValueError:
        return {}


def write_manifest(ftp: FTP, c: Conf, files: dict[str, dict]):
    data = json.dumps({'updated': time.strftime('%Y-%m-%d %H:%M:%S'), 'files': files},
                      separators=(',', ':'), sort_keys=True).encode()
    ftp.storbinary(f'STOR {rpath(c, MANIFEST)}', io.BytesIO(data))


# ----------------------------------------------------------------- helpers --

def human(n: float) -> str:
    for unit in ('B', 'KB', 'MB', 'GB'):
        if n < 1024 or unit == 'GB':
            return f'{n:.0f}{unit}' if unit == 'B' else f'{n:.1f}{unit}'
        n /= 1024
    return f'{n:.1f}GB'


def matches(rel: str, patterns: list[str]) -> bool:
    for pat in patterns:
        pat = pat.lstrip('/')
        if pat.endswith('/'):
            if rel.startswith(pat):
                return True
        elif fnmatch.fnmatch(rel, pat) or rel == pat or rel.startswith(pat + '/'):
            return True
    return False


def order_key(rel: str) -> tuple[int, str]:
    # 0: hashed build assets, 1: other static files, 2: pages/data, 3: .htaccess
    if rel == '.htaccess':
        return (3, rel)
    if rel.startswith('_next/'):
        return (0, rel)
    if rel.endswith(('.html', '.txt', '.xml', '.json')):
        return (2, rel)
    return (1, rel)


def mlsd(ftp: FTP, path: str):
    """Yield (name, facts). Falls back to NLST where MLSD is unsupported."""
    try:
        for name, facts in ftp.mlsd(path or '.', facts=['type', 'size', 'modify']):
            if name not in ('.', '..'):
                yield name, facts
    except error_perm:
        for full in ftp.nlst(path or '.'):
            name = posixpath.basename(full)
            if name in ('.', '..'):
                continue
            try:
                ftp.cwd(posixpath.join(path, name) if path else name)
                ftp.cwd('/')
                yield name, {'type': 'dir'}
            except error_perm:
                yield name, {'type': 'file'}


def walk_remote(ftp: FTP, base: str, excludes: list[str], rel: str = ''):
    here = posixpath.join(base, rel) if rel else base
    for name, facts in mlsd(ftp, here):
        child = posixpath.join(rel, name) if rel else name
        if excludes and matches(child, excludes):
            continue
        if facts.get('type') == 'dir':
            yield from walk_remote(ftp, base, excludes, child)
        elif facts.get('type') in ('file', None):
            yield child, int(facts.get('size', 0) or 0)


def list_parallel(pool: 'Pool', base: str, excludes: list[str], quiet: bool = False) -> list[tuple[str, int]]:
    """Walk the remote tree listing several folders at once. A one-by-one walk
    opens a fresh TLS data connection per folder and crawls on big trees."""
    files: list[tuple[str, int]] = []
    dirs: queue.Queue[str] = queue.Queue()
    dirs.put('')
    lock = threading.Lock()
    seen = [0]
    pending = [1]
    done = threading.Event()

    def worker():
        while not done.is_set():
            try:
                rel = dirs.get(timeout=0.2)
            except queue.Empty:
                continue
            here = posixpath.join(base, rel) if rel else base
            try:
                entries = pool.run(lambda f: list(mlsd(f, here)))
            except Exception:  # noqa: BLE001 - unreadable folder: skip it
                entries = []
            with lock:
                for name, facts in entries:
                    child = posixpath.join(rel, name) if rel else name
                    if excludes and matches(child, excludes):
                        continue
                    if facts.get('type') == 'dir':
                        pending[0] += 1
                        dirs.put(child)
                    elif facts.get('type') in ('file', None):
                        files.append((child, int(facts.get('size', 0) or 0)))
                seen[0] += 1
                pending[0] -= 1
                if sys.stdout.isatty() and not quiet:
                    print(f'\r  listing: {seen[0]} folders, {len(files)} files', end='', flush=True)
                if pending[0] == 0:
                    done.set()

    threads = [threading.Thread(target=worker, daemon=True) for _ in range(pool.q.qsize() or 1)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    if sys.stdout.isatty() and not quiet:
        print('\r', end='')
    return files


# ---------------------------------------------------------------- commands --

def cmd_deploy(c: Conf, a) -> int:
    src = (ROOT / a.src).resolve()
    if not (src / 'index.html').exists() and not a.only:
        sys.exit(f'error: {src} has no index.html. Build first (npm run build).')
    t0 = time.time()
    local = local_files(src)

    ftp = connect(c)
    remote = {} if a.force else read_manifest(ftp, c)
    # Done with this connection: close it now instead of letting it idle for
    # the whole upload (the host drops idle sessions and caps us at 8).
    safe_quit(ftp)

    selected = {k: v for k, v in local.items() if not a.only or matches(k, a.only)}
    if a.only and not selected:
        sys.exit('error: --only matched no files in ' + str(src))
    refused = sorted(k for k in selected if is_protected(k))
    for k in refused:
        selected.pop(k)
    upload = sorted((k for k, v in selected.items() if remote.get(k, {}).get('sha') != v['sha']),
                    key=order_key)
    delete = []
    if a.prune and not a.only:
        delete = sorted(k for k in remote if k not in local and not is_protected(k))

    total = sum(local[k]['size'] for k in upload)
    plan = f'{len(upload)} to upload ({human(total)}), {len(delete)} to delete, ' \
           f'{len(selected) - len(upload)} unchanged'
    if refused:
        plan += f', {len(refused)} refused (protected)'
    if a.dry_run:
        print('DRY RUN: ' + plan)
        shown = upload if a.verbose else upload[:15]
        for k in shown:
            print('  + ' + k)
        if len(upload) > len(shown):
            print(f'  ... {len(upload) - len(shown)} more (use -v to list all)')
        for k in (delete if a.verbose else delete[:15]):
            print('  - ' + k)
        return 0
    if not upload and not delete:
        print('Nothing to deploy: remote is up to date (' + plan + ').')
        return 0

    pool = Pool(c, max(1, min(c.workers, len(upload) or 1)))
    done: dict[str, dict] = dict(remote)
    failed: list[tuple[str, str]] = []
    lock = threading.Lock()
    sent = [0, 0]  # files, bytes

    def put(rel: str):
        def op(f: FTP):
            pool.ensure_dir(f, posixpath.dirname(rpath(c, rel)))
            with (src / rel).open('rb') as fh:
                f.storbinary(f'STOR {rpath(c, rel)}', fh, blocksize=1 << 16)
        try:
            pool.run(op)
            with lock:
                done[rel] = local[rel]
                sent[0] += 1
                sent[1] += local[rel]['size']
                if a.verbose:
                    print(f'  + {rel}')
                elif sys.stdout.isatty():
                    print(f'\r  {sent[0]}/{len(upload)} files, {human(sent[1])}', end='', flush=True)
        except Exception as e:  # noqa: BLE001 - report and continue
            with lock:
                failed.append((rel, str(e)[:120]))

    # Upload in phases so dependencies land before the files that use them.
    for phase in range(4):
        batch = [k for k in upload if order_key(k)[0] == phase]
        if not batch:
            continue
        threads = []
        work: queue.Queue[str] = queue.Queue()
        for k in batch:
            work.put(k)

        def worker():
            while True:
                try:
                    k = work.get_nowait()
                except queue.Empty:
                    return
                put(k)

        for _ in range(min(c.workers, len(batch))):
            t = threading.Thread(target=worker, daemon=True)
            t.start()
            threads.append(t)
        for t in threads:
            t.join()
        # Resume point: an interrupted deploy skips what already landed.
        with lock:
            pool.run(lambda f: write_manifest(f, c, done))

    removed = 0
    for rel in delete:
        try:
            pool.run(lambda f, r=rel: f.delete(rpath(c, r)))
            done.pop(rel, None)
            removed += 1
            if a.verbose:
                print(f'  - {rel}')
        except Exception as e:  # noqa: BLE001
            failed.append((rel, 'delete: ' + str(e)[:100]))
    pool.run(lambda f: write_manifest(f, c, done))
    pool.close()

    if sys.stdout.isatty() and not a.verbose:
        print('\r', end='')
    status = 'OK' if not failed else f'{len(failed)} FAILED'
    print(f'Deploy {status}: {sent[0]} uploaded ({human(sent[1])}), {removed} deleted, '
          f'{len(selected) - len(upload)} unchanged, {time.time() - t0:.0f}s')
    for rel, err in failed[:20]:
        print(f'  ! {rel}: {err}')
    if len(failed) > 20:
        print(f'  ... {len(failed) - 20} more failures')
    return 1 if failed else 0


def cmd_ls(c: Conf, a) -> int:
    ftp = connect(c)
    base = rpath(c, a.path) if a.path else (c.remote or '')
    if a.recursive:
        n = 0
        for rel, size in walk_remote(ftp, base, []):
            print(f'{human(size):>8}  {rel}')
            n += 1
            if n >= a.limit:
                print(f'... stopped at {a.limit} entries (use --limit)')
                break
    else:
        try:
            print('pwd:', ftp.pwd(), '| dir:', base or '.')
        except Exception:
            pass
        for name, facts in sorted(mlsd(ftp, base), key=lambda x: (x[1].get('type') != 'dir', x[0])):
            kind = 'd' if facts.get('type') == 'dir' else '-'
            size = human(int(facts.get('size', 0) or 0)) if kind == '-' else ''
            print(f'{kind} {size:>8}  {name}')
    safe_quit(ftp)
    return 0


def cmd_get(c: Conf, a) -> int:
    ftp = connect(c)
    dest = Path(a.local or posixpath.basename(a.remote))
    dest.parent.mkdir(parents=True, exist_ok=True)
    with dest.open('wb') as fh:
        ftp.retrbinary(f'RETR {rpath(c, a.remote)}', fh.write)
    safe_quit(ftp)
    print(f'Saved {a.remote} -> {dest} ({human(dest.stat().st_size)})')
    return 0


def cmd_backup(c: Conf, a) -> int:
    t0 = time.time()
    dest = Path(a.to or ROOT.parent / f'{ROOT.name}-server-backup-{time.strftime("%Y%m%d-%H%M%S")}')
    base = rpath(c, a.path) if a.path else (c.remote or '')
    pool = Pool(c, max(1, c.workers))
    files = list_parallel(pool, base, a.exclude or [], quiet=a.verbose)
    total = sum(s for _, s in files)
    print(f'Backing up {len(files)} files ({human(total)}) to {dest}')
    failed: list[tuple[str, str]] = []
    got = [0, 0]
    lock = threading.Lock()
    work: queue.Queue[tuple[str, int]] = queue.Queue()
    for item in files:
        work.put(item)

    def worker():
        while True:
            try:
                rel, size = work.get_nowait()
            except queue.Empty:
                return
            out = dest / rel
            out.parent.mkdir(parents=True, exist_ok=True)
            remote_file = posixpath.join(base, rel) if base else rel
            try:
                def op(f: FTP):
                    with out.open('wb') as fh:
                        f.retrbinary(f'RETR {remote_file}', fh.write)
                pool.run(op)
                with lock:
                    got[0] += 1
                    got[1] += size
                    if sys.stdout.isatty() and not a.verbose:
                        print(f'\r  {got[0]}/{len(files)} files, {human(got[1])}', end='', flush=True)
                    elif a.verbose:
                        print('  ' + rel)
            except Exception as e:  # noqa: BLE001
                with lock:
                    failed.append((rel, str(e)[:120]))

    threads = [threading.Thread(target=worker, daemon=True) for _ in range(min(c.workers, len(files) or 1))]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    pool.close()
    if sys.stdout.isatty():
        print('\r', end='')
    status = 'OK' if not failed else f'{len(failed)} FAILED'
    print(f'Backup {status}: {got[0]}/{len(files)} files ({human(got[1])}) in {time.time() - t0:.0f}s -> {dest}')
    for rel, err in failed[:20]:
        print(f'  ! {rel}: {err}')
    return 1 if failed else 0


# -------------------------------------------------------------------- main --

def main() -> int:
    common = argparse.ArgumentParser(add_help=False)
    common.add_argument('-v', '--verbose', action='store_true', help='print one line per file')
    common.add_argument('--workers', type=int, help='parallel FTP connections (default FTP_WORKERS or 4)')
    common.add_argument('--env', default=str(ENV_FILE), help='settings file (default .env.deploy)')
    p = argparse.ArgumentParser(description='NationCHAT FTP deploy tool', formatter_class=argparse.RawDescriptionHelpFormatter,
                                epilog='Commands' + __doc__.split('Commands', 1)[1])
    sub = p.add_subparsers(dest='cmd', required=True)

    d = sub.add_parser('deploy', parents=[common], help='upload changed files from the build')
    d.add_argument('--src', default='out', help='local build folder (default out)')
    d.add_argument('--only', nargs='+', metavar='PATH', help="limit to these files/folders/globs, e.g. news/ .htaccess 'staff/*'")
    d.add_argument('--dry-run', action='store_true', help='show the plan, change nothing')
    d.add_argument('--force', action='store_true', help='ignore the manifest and upload everything')
    d.add_argument('--prune', action='store_true', help='delete files uploaded by an earlier deploy that no longer exist locally')

    ls = sub.add_parser('ls', parents=[common], help='list a remote folder')
    ls.add_argument('path', nargs='?', default='')
    ls.add_argument('-r', '--recursive', action='store_true')
    ls.add_argument('--limit', type=int, default=200)

    g = sub.add_parser('get', parents=[common], help='download one remote file')
    g.add_argument('remote')
    g.add_argument('local', nargs='?')

    b = sub.add_parser('backup', parents=[common], help='download the remote site (or a folder) for safekeeping')
    b.add_argument('path', nargs='?', default='', help='remote subfolder (default: whole site)')
    b.add_argument('--to', help='local destination folder')
    b.add_argument('--exclude', nargs='+', metavar='PATTERN', help="skip matching paths, e.g. 'cstats/' '*.log'")

    a = p.parse_args()
    c = Conf.from_env(load_env(Path(a.env)), a.workers)
    try:
        return {'deploy': cmd_deploy, 'ls': cmd_ls, 'get': cmd_get, 'backup': cmd_backup}[a.cmd](c, a)
    except error_perm as e:
        print(f'FTP error: {e}')
        return 1
    except KeyboardInterrupt:
        print('\nInterrupted. Re-run the same command to resume.')
        return 130


if __name__ == '__main__':
    sys.exit(main())
