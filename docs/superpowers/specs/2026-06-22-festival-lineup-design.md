# Festival Lineup & Menu — Design

**Date:** 2026-06-22
**Page:** `app/festival/page.tsx` — 21st Annual St. Peter's Lebanese Festival (June 26–28, 2026)
**Status:** Approved in brainstorming; pending written-spec review.

## Goal

Add the festival's live-entertainment lineup (6 performers across 3 days) and the festival food-menu board to the festival page. The supplied images are designed promotional flyers (text baked in), so every image is **tap-to-enlarge** to stay readable on mobile.

## Source content

8 images supplied (`~/Desktop/untitled folder/`, WhatsApp exports):

- **6 performer flyers** — portrait, 1102×1427 (~3:4), one per star.
- **1 combined all-6 lineup poster** — 1101×1428. **Not used** (redundant with the by-day grid).
- **1 food-menu board** — landscape, 1600×800 (2:1).

Performer → day mapping (2 per day):

| Day      | Date    | Performers                         |
| -------- | ------- | ---------------------------------- |
| Friday   | June 26 | Natasha Nakhle, Nasser Deeb        |
| Saturday | June 27 | Fared Albabli, Wissam El Hajj      |
| Sunday   | June 28 | George Jabbour, Jacqueline Francis |

## Decisions (from brainstorming)

1. **Lineup layout:** grouped by day (Fri/Sat/Sun headers, two flyers each).
2. **Menu:** included as its own "Festival Menu" section, tap-to-enlarge.
3. **Page order:** Poster → When → What to Expect → **Live Entertainment** → **Festival Menu** → Where.
4. **Lightbox:** extract the modal currently embedded in `GalleryMosaic` into a shared `components/Lightbox.tsx`, used by both the homepage gallery and the new lineup/menu.

## Assets

Copy 7 files → `public/assets/images/festival-2026/` (lowercase `.jpg`, year-scoped like the existing `festival-2026.png` poster):

- `friday-natasha-nakhle.jpg`
- `friday-nasser-deeb.jpg`
- `saturday-fared-albabli.jpg`
- `saturday-wissam-el-hajj.jpg`
- `sunday-george-jabbour.jpg`
- `sunday-jacqueline-francis.jpg`
- `menu.jpg`

The combined poster and the original WhatsApp files are not copied into the repo.

## Config — `app/festival/festival-config.ts`

Extend the `FESTIVAL` object (single source of truth) so next year's update stays a one-file edit:

```ts
lineup: [
  {
    day: "Friday",
    date: "June 26",
    performers: [
      { name: "Natasha Nakhle", src: "/assets/images/festival-2026/friday-natasha-nakhle.jpg" },
      { name: "Nasser Deeb",    src: "/assets/images/festival-2026/friday-nasser-deeb.jpg" },
    ],
  },
  {
    day: "Saturday",
    date: "June 27",
    performers: [
      { name: "Fared Albabli",  src: "/assets/images/festival-2026/saturday-fared-albabli.jpg" },
      { name: "Wissam El Hajj", src: "/assets/images/festival-2026/saturday-wissam-el-hajj.jpg" },
    ],
  },
  {
    day: "Sunday",
    date: "June 28",
    performers: [
      { name: "George Jabbour",     src: "/assets/images/festival-2026/sunday-george-jabbour.jpg" },
      { name: "Jacqueline Francis", src: "/assets/images/festival-2026/sunday-jacqueline-francis.jpg" },
    ],
  },
],
menuSrc: "/assets/images/festival-2026/menu.jpg",
```

## Components

### `components/Lightbox.tsx` — new (extracted)

Reusable fullscreen image viewer. Props:

```ts
type Props = {
  images: string[];
  index: number | null; // null = closed
  onChange: (index: number | null) => void;
  alt?: (index: number) => string; // optional per-image alt
};
```

Behavior carried verbatim from `GalleryMosaic`'s current modal: `bg-ink/95 backdrop-blur-md` overlay, close/prev/next buttons, Escape / ← / → keys, body-scroll lock, `data-lenis-prevent`, `n / total` counter, `object-contain` image, `priority` on the open image. **When `images.length === 1`, hide the prev/next arrows and the counter** (for the single menu image). `backdrop-blur` stays acceptable here because the overlay only exists while open (per CLAUDE.md, blur is only a problem on always-visible elements).

### `components/GalleryMosaic.tsx` — refactor

Keep the 6-tile mosaic grid and its `openIndex` state. Replace the inline modal JSX (current lines ~80–141) with `<Lightbox images={images} index={openIndex} onChange={setOpenIndex} />`. No visible behavior change — this is a regression-checked extraction.

### `components/FestivalLineup.tsx` — new (client)

Renders `FESTIVAL.lineup`. Flatten performers to a single ordered array `[natasha, nasser, fared, wissam, george, jacqueline]` for the lightbox cycle; track `openIndex` over that array.

- Per day: a `font-display` gold sub-header `Day · date`, then `grid grid-cols-2 gap-4 sm:gap-6` of the two flyers.
- Flyer card (button): `aspect-[1102/1427] rounded-2xl ring-1 ring-bone/10 hover:ring-gold/40 overflow-hidden bg-ink-900`, `Image fill object-cover` with `group-hover:scale-105`, subtle top gradient on hover (match mosaic tile).
- Below the fold → no `priority` (lazy-load). `sizes="(max-width: 768px) 50vw, 400px"`.
- Renders the shared `<Lightbox>` with `alt={(i) => "<name> — live at the Lebanese Festival, <day> <date>"}`.

### `components/FestivalMenu.tsx` — new (client)

Single tap-to-enlarge image. Button wraps the menu board: `aspect-[2/1] rounded-2xl ring-1 ring-bone/10 hover:ring-gold/40`, `Image fill object-cover`. Opens `<Lightbox images={[menuSrc]} index={open ? 0 : null} onChange={...} />` → single-image mode (no arrows/counter). Alt: "Cedar's Festival menu — sandwiches, bowls, saj, sweets, and drinks".

## Page integration — `app/festival/page.tsx`

Insert two `<section>`s into the existing `max-w-4xl … space-y-16` container, **between "What to Expect" and "Where"**:

- **Live Entertainment** — `<h2>` + `<FestivalLineup />`.
- **Festival Menu** — `<h2>` + `<FestivalMenu />`.

Both `<h2>`s reuse the existing heading style: `font-display text-3xl sm:text-4xl text-gold tracking-tight text-center mb-8`. Server component imports the two client components; no other page logic changes.

## Styling / tokens

Theme tokens only (no raw hex): `gold` headings, `ink-900` surfaces, `ring-bone/10`, `rounded-2xl`, `shadow-glow` (not `-strong`). Consistent with `PageHero` and the homepage gallery.

## Out of scope

- Combined all-6 poster (not displayed).
- OG / social image changes.
- Homepage festival card (unchanged).
- Auto-hide + daily `revalidate` are already inherited from the festival page — untouched.

## Verification

- `pnpm lint` clean.
- `pnpm dev`: festival page shows the lineup grouped by day and the menu; each flyer and the menu open the lightbox; Escape / arrows / counter work; menu opens in single-image mode (no arrows); **homepage gallery lightbox still works** (regression from the extraction).
- Narrow viewport: two portrait flyers per row stay legible; tap-to-enlarge makes flyer text and menu prices readable.
