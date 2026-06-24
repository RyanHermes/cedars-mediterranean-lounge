"use client";

import Image from "next/image";
import { useState } from "react";

import { FESTIVAL } from "@/app/festival/festival-config";

import Lightbox from "./Lightbox";

// Flatten performers across days into one ordered list for the lightbox cycle,
// and record where each day starts so a tile maps to its global index.
const slides = FESTIVAL.lineup.flatMap((day) =>
  day.performers.map((performer) => ({
    ...performer,
    day: day.day,
    date: day.date,
  }))
);

const dayStart: number[] = [];
FESTIVAL.lineup.reduce((start, day, dayIndex) => {
  dayStart[dayIndex] = start;
  return start + day.performers.length;
}, 0);

const images = slides.map((slide) => slide.src);

const slideAlt = (i: number) =>
  `${slides[i].name} — live at the ${FESTIVAL.shortName}, ${slides[i].day} ${slides[i].date}`;

export default function FestivalLineup() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="space-y-10">
        {FESTIVAL.lineup.map((day, dayIndex) => (
          <div key={day.day}>
            <h3 className="font-display text-xl sm:text-2xl text-gold text-center mb-5">
              {day.day}
              <span className="text-bone-muted text-sm font-sans ml-2">
                · {day.date}
              </span>
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
              {day.performers.map((performer, i) => {
                const index = dayStart[dayIndex] + i;
                return (
                  <button
                    key={performer.src}
                    onClick={() => setOpenIndex(index)}
                    aria-label={`Enlarge ${performer.name} flyer`}
                    className="group relative aspect-[1102/1427] overflow-hidden rounded-2xl ring-1 ring-bone/10 hover:ring-gold/40 transition-all bg-ink-900"
                  >
                    <Image
                      src={performer.src}
                      alt={`${performer.name} — live at the ${FESTIVAL.shortName}, ${day.day} ${day.date}`}
                      fill
                      sizes="(max-width: 768px) 50vw, 320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Lightbox
        images={images}
        index={openIndex}
        onChange={setOpenIndex}
        alt={slideAlt}
      />
    </>
  );
}
