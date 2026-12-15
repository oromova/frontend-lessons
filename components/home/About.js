import Image from "next/image";
import Container from "@/components/ui/Container";
import { socialLinks } from "@/data/site";

export default function About() {
  return (
    <section aria-labelledby="about-title" className="pb-20 md:pb-28">
      <Container className="grid grid-cols-1 items-center gap-12 md:grid-cols-[280px_1fr]">
        <Image
          src="/images/yulduz.jpg"
          alt="Yulduz Oromova"
          width={560}
          height={600}
          className="aspect-[14/15] w-full max-w-[280px] rounded-3xl object-cover"
        />

        <div>
          <p className="text-sm text-muted">Muallif haqida</p>
          <h2 id="about-title" className="mt-2 text-3xl font-semibold">
            Salom, men Yulduz Mahmurbekovna
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted">
            Frontend dasturchiman. O'rgangan narsalarimni o'zbek tilida tushunarli qilib ulashish uchun bu saytni
            qurdim. Saytning o'zi ham mening loyiham: Next.js va Tailwind CSS bilan yozilgan.
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            {socialLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-line px-6 py-3 text-sm font-semibold hover:bg-surface"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}