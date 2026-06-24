"use client";

import Image from "next/image";
import { useState } from "react";

import Lightbox from "./Lightbox";

type Props = { images: string[] };

const FEATURED_COUNT = 6;

const TILE_CLASSES = [
  "lg:col-span-2 lg:row-span-2", // 1 — hero
  "lg:col-span-2", //               2 — wide top right
  "", //                            3 — small
  "lg:row-span-2", //               4 — tall right
  "", //                            5 — small
  "lg:col-span-2", //               6 — wide bottom
];

export default function GalleryMosaic({ images }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const featured = images.slice(0, FEATURED_COUNT);

  return (
    <>
      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-3 lg:h-[640px]">
        {featured.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpenIndex(i)}
            aria-label={`Open gallery image ${i + 1}`}
            className={`group relative aspect-[4/3] lg:aspect-auto overflow-hidden rounded-2xl ring-1 ring-bone/10 hover:ring-gold/40 transition-all bg-ink-900 ${TILE_CLASSES[i] ?? ""}`}
          >
            <Image
              src={src}
              alt={`Cedar's gallery image ${i + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </button>
        ))}
      </div>

      <Lightbox
        images={images}
        index={openIndex}
        onChange={setOpenIndex}
        alt={(i) => `Cedar's gallery image ${i + 1}`}
      />
    </>
  );
}
