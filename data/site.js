export const navLinks = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/learn", label: "Darslar" },
  { href: "/interview", label: "Intervyu" },
  { href: "/about", label: "Men haqimda" },
];

export const tracks = [
  {
    slug: "html",
    label: "HTML",
    mono: "<>",
    description: "Sahifa tuzilishi, semantik teglar va formalar.",
    level: "Boshlang'ich",
    hours: 3,
    lessons: 12,
    cover: "bg-[#e8e6ff] text-royal",
  },
  {
    slug: "css",
    label: "CSS",
    mono: "{}",
    description: "Flexbox, Grid va moslashuvchan dizayn.",
    level: "Boshlang'ich",
    hours: 4,
    lessons: 16,
    cover: "bg-[#fff1cc] text-[#8a5a00]",
  },
  {
    slug: "javascript",
    label: "JavaScript",
    mono: "JS",
    description: "O'zgaruvchilar, funksiyalar, DOM va async.",
    level: "Boshlang'ich",
    hours: 6,
    lessons: 24,
    cover: "bg-navy text-accent",
  },
  {
    slug: "react",
    label: "React",
    mono: "R",
    description: "Komponentlar, props, state va hook'lar.",
    level: "O'rta",
    hours: 3,
    lessons: 10,
    cover: "bg-[#dff5ec] text-[#11684a]",
  },
  {
    slug: "nextjs",
    label: "Next.js",
    mono: "N",
    description: "Routing, Server Components va SEO.",
    level: "O'rta",
    hours: 4,
    lessons: 14,
    cover: "bg-ink text-white",
  },
  {
    slug: "typescript",
    label: "TypeScript",
    mono: "TS",
    description: "Tiplar, interfeyslar va xavfsiz kod.",
    level: "O'rta",
    hours: 3,
    lessons: 10,
    cover: "bg-[#e3eeff] text-[#1d4fa8]",
  },
];

export const socialLinks = [
  { href: "https://github.com/oromova", label: "GitHub" },
  { href: "https://t.me/yulduz_oromova", label: "Telegram" },
  { href: "https://www.linkedin.com/in/oromova/", label: "LinkedIn" },
];

export function getTrack(slug) {
  return tracks.find((track) => track.slug === slug);
}