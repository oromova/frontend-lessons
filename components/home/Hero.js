import Link from "next/link";
import Container from "@/components/ui/Container";
import CodeWindow from "./CodeWindow";

export default function Hero() {
  return (
    <section className="bg-navy text-white">
      <Container className="grid grid-cols-1 items-center gap-14 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm text-accent">
            O'zbek tilida bepul darslar
          </p>

          <h1 className="mt-6 text-4xl leading-tight font-bold md:text-5xl">
            Frontend dasturlashni <span className="text-accent">noldan</span> o'rganing
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            HTML, CSS va JavaScript'dan boshlab React, Next.js va TypeScript'gacha. Har bir dars amaliy misol va mashq
            bilan.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/learn" className="rounded-lg bg-accent px-6 py-3 font-semibold text-navy hover:brightness-95">
              Darslarni boshlash
            </Link>
            <Link
              href="/interview"
              className="rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white/10"
            >
              Intervyu savollari
            </Link>
          </div>
        </div>

        <CodeWindow />
      </Container>
    </section>
  );
}