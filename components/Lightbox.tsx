"use client";

import Image from "next/image";
import { useCallback, useEffect } from "react";

type Props = {
  images: string[];
  index: number | null; // null = closed
  onChange: (index: number | null) => void;
  alt?: (index: number) => string;
};

export default function Lightbox({ images, index, onChange, alt }: Props) {
  const close = useCallback(() => onChange(null), [onChange]);
  const next = useCallback(
    () => onChange(index === null ? null : (index + 1) % images.length),
    [index, images.length, onChange]
  );
  const prev = useCallback(
    () =>
      onChange(
        index === null ? null : (index - 1 + images.length) % images.length
      ),
    [index, images.length, onChange]
  );

  useEffect(() => {
    if (index === null) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = originalOverflow;
    };
  }, [index, close, next, prev]);

  if (index === null) return null;

  const multiple = images.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-12"
      onClick={close}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          close();
        }}
        aria-label="Close"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-ink-900 ring-1 ring-bone/20 text-bone hover:text-gold hover:ring-gold/40 flex items-center justify-center text-2xl leading-none transition-colors"
      >
        ×
      </button>

      {multiple && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ink-900/80 ring-1 ring-bone/20 text-bone hover:text-gold hover:ring-gold/40 flex items-center justify-center text-3xl leading-none transition-colors"
          >
            ‹
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-ink-900/80 ring-1 ring-bone/20 text-bone hover:text-gold hover:ring-gold/40 flex items-center justify-center text-3xl leading-none transition-colors"
          >
            ›
          </button>
        </>
      )}

      <div
        className="relative w-full h-full max-w-6xl max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          key={index}
          src={images[index]}
          alt={alt ? alt(index) : `Image ${index + 1}`}
          fill
          sizes="90vw"
          className="object-contain"
          priority
        />
      </div>

      {multiple && (
        <p className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 text-bone-muted text-sm tabular-nums">
          {index + 1} / {images.length}
        </p>
      )}
    </div>
  );
}
