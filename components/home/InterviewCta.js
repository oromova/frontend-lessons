import Link from "next/link";
import Container from "@/components/ui/Container";

export default function InterviewCta() {
  return (
    <section aria-labelledby="interview-cta-title" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-8 rounded-3xl bg-navy p-8 text-white md:flex-row md:items-center md:justify-between md:p-14">
          <div className="max-w-2xl">
            <h2 id="interview-cta-title" className="text-2xl font-semibold md:text-3xl">
              Ish suhbatiga tayyorlanyapsizmi?
            </h2>
            <p className="mt-3 text-white/70">
              Junior va middle darajadagi frontend intervyularida eng ko'p so'raladigan savollar va qisqa javoblar.
            </p>
          </div>

          <Link
            href="/interview"
            className="shrink-0 self-start rounded-lg bg-accent px-8 py-4 font-semibold text-navy hover:brightness-95 md:self-auto"
          >
            Savollarni ko'rish
          </Link>
        </div>
      </Container>
    </section>
  );
}