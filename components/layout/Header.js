import Link from "next/link";
import Container from "@/components/ui/Container";
import { navLinks } from "@/data/site";
import { createClient } from "@/lib/supabase/server";
import MobileMenu from "./MobileMenu";

export default async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="relative bg-navy text-white">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-sm text-navy">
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
          href={user ? "/profile" : "/login"}
          className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-navy transition hover:brightness-95 md:inline-block"
        >
          {user ? "Profil" : "Kirish"}
        </Link>

        <MobileMenu isLoggedIn={Boolean(user)} />
      </Container>
    </header>
  );
}