'use client';

import Image from 'next/image';
import { useState } from 'react';

const CloseIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2}>
        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
);
const ChevronLeftIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <polyline points="15 18 9 12 15 6" />
    </svg>
);
const ChevronRightIcon = () => (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <polyline points="9 18 15 12 9 6" />
    </svg>
);

function Lightbox({
    images,
    index,
    onClose,
    onPrev,
    onNext,
    onSelect,
}: {
    images: string[];
    index: number;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
    onSelect: (i: number) => void;
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.92)' }}
            onClick={onClose}
        >
            <button
                onClick={onClose}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            >
                <CloseIcon />
            </button>

            <div
                className="absolute top-5 left-1/2 -translate-x-1/2 text-white/50 z-10"
                style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px' }}
            >
                {index + 1} / {images.length}
            </div>

            {images.length > 1 && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onPrev();
                    }}
                    className="absolute left-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
                >
                    <ChevronLeftIcon />
                </button>
            )}

            <div className="relative w-[90vw] max-w-5xl h-[80vh] px-16" onClick={(e) => e.stopPropagation()}>
                <Image
                    src={images[index]}
                    alt={`Screenshot ${index + 1}`}
                    fill
                    className="object-contain rounded-[10px]"
                    sizes="90vw"
                />
            </div>

            {images.length > 1 && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onNext();
                    }}
                    className="absolute right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
                >
                    <ChevronRightIcon />
                </button>
            )}

            {images.length > 1 && (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((src, i) => (
                        <button
                            key={i}
                            onClick={(e) => {
                                e.stopPropagation();
                                onSelect(i);
                            }}
                            className={`relative w-10 h-10 rounded-[6px] overflow-hidden border-2 transition-all ${
                                i === index ? 'border-white opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
                            }`}
                        >
                            <Image src={src} alt="" fill className="object-cover" sizes="40px" />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export function ProjectGalleryClient({
    images,
    accentHex,
}: {
    images: string[];
    accentHex: string;
}) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    if (images.length === 0) return null;

    const open = (i: number) => setLightboxIndex(i);
    const close = () => setLightboxIndex(null);
    const prev = () =>
        setLightboxIndex((i) => (i === null ? 0 : (i - 1 + images.length) % images.length));
    const next = () =>
        setLightboxIndex((i) => (i === null ? 0 : (i + 1) % images.length));

    const [hero, ...rest] = images;
    const thumbs = rest.slice(0, 3);
    const overflow = images.length - 4;

    return (
        <>
            <div className="mt-12 opacity-0 animate-[fadeUp_0.55s_0.2s_ease_forwards]">
                <p
                    className="text-[10px] uppercase tracking-[0.15em] text-[#bbb] mb-4"
                    style={{ fontFamily: "'DM Mono', monospace" }}
                >
                    Gallery
                </p>

                <div
                    className="relative w-full rounded-[14px] overflow-hidden border border-black/[0.08] shadow-[0_4px_40px_rgba(0,0,0,0.07)] cursor-zoom-in mb-3 group"
                    style={{ height: '420px' }}
                    onClick={() => open(0)}
                >
                    <Image
                        src={hero}
                        alt="Project screenshot 1"
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        sizes="780px"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    <div
                        className="absolute bottom-0 left-0 right-0 h-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: accentHex }}
                    />
                    <div
                        className="absolute top-3 right-3 px-2 py-1 rounded-md bg-black/40 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px' }}
                    >
                        click to expand
                    </div>
                </div>

                {thumbs.length > 0 && (
                    <div
                        className={`grid gap-3 ${
                            thumbs.length === 1
                                ? 'grid-cols-1'
                                : thumbs.length === 2
                                  ? 'grid-cols-2'
                                  : 'grid-cols-3'
                        }`}
                    >
                        {thumbs.map((src, i) => {
                            const isLast = i === thumbs.length - 1 && overflow > 0;
                            return (
                                <div
                                    key={i}
                                    className="relative rounded-[10px] overflow-hidden border border-black/[0.08] cursor-zoom-in group"
                                    style={{ height: '160px' }}
                                    onClick={() => open(i + 1)}
                                >
                                    <Image
                                        src={src}
                                        alt={`Project screenshot ${i + 2}`}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                        sizes="(max-width: 780px) 33vw, 240px"
                                    />
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                                    {isLast && (
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                            <span
                                                className="text-white font-medium"
                                                style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px' }}
                                            >
                                                +{overflow} more
                                            </span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {lightboxIndex !== null && (
                <Lightbox
                    images={images}
                    index={lightboxIndex}
                    onClose={close}
                    onPrev={prev}
                    onNext={next}
                    onSelect={setLightboxIndex}
                />
            )}
        </>
    );
}
