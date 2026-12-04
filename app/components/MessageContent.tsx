'use client';

import { parseIrcSegments, extractLinks, IRC_PALETTE_DARK, IRC_PALETTE_LIGHT } from '../webchat/utils';
import { useState } from 'react';
import { useTheme } from './ThemeProvider';

// Images load only when the reader asks or toggles.
function ImagePreview({ url, label }: { url: string; label: string }) {
    const [show, setShow] = useState(false);
    const [failed, setFailed] = useState(false);
    let host = '';
    try { host = new URL(url).hostname; } catch { /* keep empty */ }

    return (
        <span className="contents">
            <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="underline text-neon-cyan break-all">
                ▸ {label.slice(0, 48)}
            </a>{' '}
            {!show ? (
                <button
                    type="button"
                    onClick={() => setShow(true)}
                    className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded border border-white/15 bg-white/5 text-[var(--wc-muted,#9ca3af)] hover:text-neon-cyan hover:border-neon-cyan/50 transition-colors"
                    title={host ? `Load image from ${host}` : 'Load image'}
                >
                    <i className="fa-regular fa-image text-[10px]"></i>
                    <span>show image</span>
                </button>
            ) : failed ? (
                <span className="text-[11px] text-[var(--wc-muted,#9ca3af)]">(image could not be loaded)</span>
            ) : (
                <span className="block my-2 max-w-sm">
                    <span className="relative block group rounded-lg overflow-hidden border border-white/10 group-hover:border-neon-cyan/50 bg-black/40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={url}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="max-h-60 w-auto rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                            onError={() => setFailed(true)}
                        />
                        <button
                            type="button"
                            onClick={(e) => { e.preventDefault(); setShow(false); }}
                            className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 hover:bg-red-600 text-white text-[10px] backdrop-blur transition-colors"
                            title="Hide image"
                        >
                            <i className="fa-solid fa-xmark mr-1"></i>hide
                        </button>
                    </span>
                </span>
            )}
        </span>
    );
}

// YouTube video card with thumbnail & inline player embed
function YouTubePreview({ url, videoId }: { url: string; videoId: string }) {
    const [play, setPlay] = useState(false);

    return (
        <span className="block my-2 max-w-md rounded-xl overflow-hidden border border-red-500/20 bg-[var(--wc-panel,#131b2e)] shadow-lg transition-all">
            {!play ? (
                <div className="relative group cursor-pointer" onClick={() => setPlay(true)}>
                    <div className="aspect-video w-full relative bg-black/60 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                            alt="YouTube Thumbnail"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                <i className="fa-solid fa-play text-lg ml-0.5"></i>
                            </div>
                        </div>
                        <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/70 text-red-400 text-[11px] font-bold backdrop-blur">
                            <i className="fa-brands fa-youtube text-red-500"></i> YouTube
                        </div>
                    </div>
                    <div className="p-2.5 flex items-center justify-between text-xs bg-[var(--wc-elev,#1a233b)]">
                        <span className="text-[var(--wc-muted,#9ca3af)] truncate">Click to play video in chat</span>
                        <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            onClick={(e) => e.stopPropagation()}
                            className="text-neon-cyan hover:underline ml-2 flex items-center gap-1 text-[11px] font-semibold"
                        >
                            Open on YouTube <i className="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                        </a>
                    </div>
                </div>
            ) : (
                <div className="relative">
                    <div className="aspect-video w-full">
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full border-0"
                        ></iframe>
                    </div>
                    <div className="p-2 bg-[var(--wc-elev,#1a233b)] flex justify-between items-center text-xs">
                        <span className="text-[var(--wc-muted,#9ca3af)] text-[11px]">YouTube Video</span>
                        <button
                            type="button"
                            onClick={() => setPlay(false)}
                            className="text-[11px] text-[var(--wc-muted,#9ca3af)] hover:text-white px-2 py-0.5 rounded border border-white/10 hover:border-white/30"
                        >
                            Close Player
                        </button>
                    </div>
                </div>
            )}
        </span>
    );
}

interface MessageContentProps {
    text: string;
    channel?: string;
}

// Safely render an IRC message: mIRC formatting + auto-linkified URLs + image/video previews.
export default function MessageContent({ text }: MessageContentProps) {
    const { theme } = useTheme();
    if (!text) return null;

    const segments = parseIrcSegments(text);
    const palette = theme === 'dark' ? IRC_PALETTE_DARK : IRC_PALETTE_LIGHT;

    return (
        <>
            {segments.map((seg, segIdx) => {
                const style: React.CSSProperties = {};
                if (seg.colorIdx != null) style.color = palette[seg.colorIdx];
                if (seg.bgIdx != null) style.backgroundColor = IRC_PALETTE_DARK[seg.bgIdx];
                if (seg.bold) style.fontWeight = 700;
                if (seg.underline) style.textDecoration = 'underline';
                if (seg.italic) style.fontStyle = 'italic';

                const mode = seg.bold ? 'b' : seg.underline ? 'u' : seg.italic ? 'i' : 'n';

                let content: React.ReactNode = seg.text;
                if (seg.text && seg.colorIdx == null && seg.bgIdx == null && mode === 'n') {
                    const links = extractLinks(seg.text);
                    if (links.some(l => typeof l !== 'string')) {
                        content = links.map((l, i) => {
                            if (typeof l === 'string') return <span key={i}>{l}</span>;
                            if (l.isYoutube && l.youtubeId) {
                                return (
                                    <span key={i}>
                                        <a
                                            href={l.url}
                                            target="_blank"
                                            rel="noopener noreferrer nofollow"
                                            className="underline text-neon-cyan break-all"
                                        >
                                            {l.text.slice(0, 64)}
                                        </a>
                                        <YouTubePreview url={l.url} videoId={l.youtubeId} />
                                    </span>
                                );
                            }
                            if (l.isImage) return <ImagePreview key={i} url={l.url} label={l.text} />;
                            return (
                                <a
                                    key={i}
                                    href={l.url}
                                    target="_blank"
                                    rel="noopener noreferrer nofollow"
                                    className="underline text-neon-cyan break-all"
                                >
                                    {l.text.slice(0, 64)}
                                </a>
                            );
                        });
                    }
                }

                return <span key={segIdx} style={style}>{content}</span>;
            })}
        </>
    );
}