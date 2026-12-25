import Link from "next/link";
import Container from "@/components/ui/Container";
import { navLinks, tracks, socialLinks } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-sm text-navy">
              &lt;/&gt;
            </span>
            Frontend UZ
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            HTML, CSS, JavaScript, React, Next.js va TypeScript darslari o'zbek tilida.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Kurslar</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {tracks.map((track) => (
              <li key={track.slug}>
                <Link href={`/learn/${track.slug}`} className="text-white/60 hover:text-white">
                  {track.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Sahifalar</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/60 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold">Aloqa</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-wrap justify-between gap-4 py-6 text-sm text-white/50">
          <p>© {year} Frontend UZ. Yulduz Oromova.</p>
          <Link href="/privacy" className="hover:text-white">
            Maxfiylik siyosati
          </Link>
        </Container>
      </div>
    </footer>
  );
}