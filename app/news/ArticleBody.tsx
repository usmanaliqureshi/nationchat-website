import Link from 'next/link';
import type { Block, Inline } from './data';
import { headingIds } from './slug';

function InlineContent({ content }: { content: Inline[] }) {
    return (
        <>
            {content.map((seg, i) => {
                if (typeof seg === 'string') return <span key={i} className="whitespace-pre-line">{seg}</span>;
                let node: React.ReactNode = <span className="whitespace-pre-line">{seg.text}</span>;
                if (seg.code) node = <code className="font-mono">{node}</code>;
                if (seg.em) node = <em>{node}</em>;
                if (seg.strong) node = <strong className="font-bold">{node}</strong>;
                if (seg.href) {
                    const internal = seg.href.startsWith('/');
                    node = internal ? (
                        <Link href={seg.href}>{node}</Link>
                    ) : (
                        <a href={seg.href} target="_blank" rel="noopener noreferrer nofollow" className="break-words">{node}</a>
                    );
                }
                return <span key={i}>{node}</span>;
            })}
        </>
    );
}

// Renders structured article content as React elements. No HTML strings are
// injected, so migrated content cannot carry scripts or markup into the page.
export default function ArticleBody({ blocks }: { blocks: Block[] }) {
    const ids = headingIds(blocks);

    return (
        <>
            {blocks.map((b, i) => {
                switch (b.kind) {
                    case 'h':
                        return (
                            <h2 key={i} id={ids.get(i)} className="scroll-mt-[calc(var(--nc-header-h)+24px)]">
                                <InlineContent content={b.content} />
                            </h2>
                        );
                    case 'pre':
                        return <pre key={i} className="nc-pre"><InlineContent content={b.content} /></pre>;
                    case 'ul':
                    case 'ol': {
                        const List = b.kind;
                        return (
                            <List key={i}>
                                {b.items.map((item, j) => <li key={j}><InlineContent content={item} /></li>)}
                            </List>
                        );
                    }
                    case 'img':
                        return (
                            // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized archive assets
                            <img key={i} src={b.src} alt={b.alt} loading="lazy" className="max-w-full h-auto rounded-[10px] border border-[var(--border-color)]" />
                        );
                    default:
                        return <p key={i}><InlineContent content={b.content} /></p>;
                }
            })}
        </>
    );
}
