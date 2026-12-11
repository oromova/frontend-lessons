import Link from "next/link";
import Container from "@/components/ui/Container";

const navLinks = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/learn", label: "Darslar" },
  { href: "/interview", label: "Intervyu" },
  { href: "/about", label: "Men haqimda" },
];

export default function Header() {
  return (
    <header className="bg-navy text-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="bg-accent text-navy grid size-8 place-items-center rounded-lg font-mono text-sm">
            &lt;/&gt;
          </span>
          Frontend UZ
        </Link>

        <nav aria-label="Asosiy menyu" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/70 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/profile"
          className="bg-accent text-navy hidden rounded-lg px-4 py-2 text-sm font-semibold transition hover:brightness-95 md:inline-block"
        >
          Profil
        </Link>
      </Container>
    </header>
  );
}
