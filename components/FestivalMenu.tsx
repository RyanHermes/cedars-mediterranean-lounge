"use client";

import Image from "next/image";
import { useState } from "react";

import { FESTIVAL } from "@/app/festival/festival-config";

import Lightbox from "./Lightbox";

const MENU_ALT =
  "Cedar's Festival menu — sandwiches, bowls, saj, sweets, and drinks";

export default function FestivalMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Enlarge festival menu"
        className="group relative block w-full aspect-[2/1] overflow-hidden rounded-2xl ring-1 ring-bone/10 hover:ring-gold/40 transition-all bg-ink-900 shadow-glow"
      >
        <Image
          src={FESTIVAL.menuSrc}
          alt={MENU_ALT}
          fill
          sizes="(max-width: 896px) 100vw, 896px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </button>

      <Lightbox
        images={[FESTIVAL.menuSrc]}
        index={open ? 0 : null}
        onChange={(i) => setOpen(i !== null)}
        alt={() => MENU_ALT}
      />
    </>
  );
}
