"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/data/site";

export default function MobileMenu({ isLoggedIn }) {
  const [isOpen, setIsOpen] = useState(false);

  const mobileLinks = [
    ...navLinks,
    isLoggedIn ? { href: "/profile", label: "Profil" } : { href: "/login", label: "Kirish" },
  ];

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Menyuni yopish" : "Menyuni ochish"}
        className="grid size-10 place-items-center rounded-lg text-xl text-white hover:bg-white/10"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <nav id="mobile-menu" aria-label="Mobil menyu" className="absolute inset-x-0 top-16 z-50 border-t border-white/10 bg-navy">
          <ul className="flex flex-col px-6 py-4">
            {mobileLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setIsOpen(false)} className="block py-3 text-white/80 hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}