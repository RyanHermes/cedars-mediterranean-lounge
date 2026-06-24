export const FESTIVAL = {
  name: "21st Annual St. Peter's Lebanese Festival",
  shortName: "Lebanese Festival",
  tagline: "Rooted in Lebanon, Rising in Canada",
  dateRange: "June 26 – 28, 2026",
  schedule: [
    { day: "Friday", date: "June 26, 2026", hours: "11:00 AM – 11:00 PM" },
    { day: "Saturday", date: "June 27, 2026", hours: "11:00 AM – 11:00 PM" },
    { day: "Sunday", date: "June 28, 2026", hours: "11:00 AM – 10:00 PM" },
  ],
  address: "166 Tecumseh Rd W, Windsor, ON N8X 1E9",
  phoneDisplay: "(519) 973-7240",
  phoneTel: "+15199737240",
  highlights: [
    "Lebanese Food",
    "Live Music",
    "Folk Dance",
    "Kids Fun Games",
    "Raffle Prizes",
    "Drinks & More",
  ],
  lineup: [
    {
      day: "Friday",
      date: "June 26",
      performers: [
        {
          name: "Natasha Nakhle",
          src: "/assets/images/festival-2026/friday-natasha-nakhle.jpg",
        },
        {
          name: "Nasser Deeb",
          src: "/assets/images/festival-2026/friday-nasser-deeb.jpg",
        },
      ],
    },
    {
      day: "Saturday",
      date: "June 27",
      performers: [
        {
          name: "Fared Albabli",
          src: "/assets/images/festival-2026/saturday-fared-albabli.jpg",
        },
        {
          name: "Wissam El Hajj",
          src: "/assets/images/festival-2026/saturday-wissam-el-hajj.jpg",
        },
      ],
    },
    {
      day: "Sunday",
      date: "June 28",
      performers: [
        {
          name: "George Jabbour",
          src: "/assets/images/festival-2026/sunday-george-jabbour.jpg",
        },
        {
          name: "Jacqueline Francis",
          src: "/assets/images/festival-2026/sunday-jacqueline-francis.jpg",
        },
      ],
    },
  ],
  posterSrc: "/assets/images/festival-2026.png",
  posterWidth: 800,
  posterHeight: 1600,
  menuSrc: "/assets/images/festival-2026/menu.jpg",
  endIso: "2026-06-29T00:00:00-04:00",
} as const;

export function isFestivalActive(now: Date = new Date()): boolean {
  return now.getTime() < new Date(FESTIVAL.endIso).getTime();
}
