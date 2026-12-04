'use client';

import { useEffect, useRef, useState } from 'react';

const bars = [38, 62, 46, 78, 54, 88];

/**
 * Layout preview with a designed fallback: the legacy /cstats/ thumbnails
 * are not shipped with the app, so a missing preview still looks intentional.
 */
export default function LayoutThumb({ file, name }: { file: string; name: string }) {
    const [ok, setOk] = useState(true);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const img = imgRef.current;
        if (img && img.complete && img.naturalWidth === 0) setOk(false);
    }, []);

    return (
        <span className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border-color)] bg-[var(--feature-bg)]">
            {ok ? (
                // eslint-disable-next-line @next/next/no-img-element -- static cstats thumbnails, next/image adds no value here
                <img
                    ref={imgRef}
                    src={`/cstats/images/${file}_th.png`}
                    alt={`${name} layout preview`}
                    onError={() => setOk(false)}
                    className="h-full w-full object-cover"
                />
            ) : (
                <span className="flex h-full w-full flex-col justify-between p-[16px]">
                    <span className="flex items-center gap-[5px]">
                        <span className="h-[6px] w-[6px] rounded-full bg-[var(--border-color)]" />
                        <span className="h-[6px] w-[6px] rounded-full bg-[var(--border-color)]" />
                        <span className="h-[6px] w-[6px] rounded-full bg-[var(--border-color)]" />
                        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                            {name}
                        </span>
                    </span>
                    <span className="flex flex-1 items-end gap-[6px] py-[12px]">
                        {bars.map((h, i) => (
                            <span
                                key={h}
                                className="w-full rounded-[2px]"
                                style={{
                                    height: `${h}%`,
                                    backgroundColor: i === bars.length - 1 ? 'var(--accent)' : 'var(--forest)',
                                    opacity: i === bars.length - 1 ? 1 : 0.26,
                                }}
                            />
                        ))}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        {file}_th.png
                    </span>
                </span>
            )}
        </span>
    );
}
