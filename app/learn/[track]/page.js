import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import { tracks } from "@/data/site";
import { getLessons } from "@/lib/lessons";

function getTrack(slug) {
  return tracks.find((track) => track.slug === slug);
}

export function generateStaticParams() {
  return tracks.map((track) => ({ track: track.slug }));
}

export async function generateMetadata({ params }) {
  const { track: slug } = await params;
  const track = getTrack(slug);

  if (!track) return {};

  return {
    title: `${track.label} kursi`,
    description: track.description,
  };
}

export default async function TrackPage({ params }) {
  const { track: slug } = await params;
  const track = getTrack(slug);

  if (!track) notFound();

  const lessons = await getLessons(slug);

  return (
    <main>
      <section className="bg-navy text-white">
        <Container className="py-16 md:py-20">
          <Link href="/learn" className="text-sm text-white/60 hover:text-white">
            ← Barcha kurslar
          </Link>
          <h1 className="mt-4 text-3xl font-bold md:text-4xl">{track.label}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">{track.description}</p>
          <p className="mt-6 text-sm text-white/60">
            {track.level} · {track.hours} soat · {track.lessons} dars
          </p>
        </Container>
      </section>

      <section aria-labelledby="lessons-title">
        <Container className="py-16 md:py-20">
          <h2 id="lessons-title" className="text-2xl font-semibold">
            Darslar
          </h2>

          {lessons.length === 0 ? (
            <p className="mt-6 text-muted">Bu kurs darslari tez orada qo'shiladi.</p>
          ) : (
            <ol className="mt-8 flex max-w-3xl flex-col gap-3">
              {lessons.map((lesson, index) => (
                <li key={lesson.slug}>
                  <Link
                    href={`/learn/${track.slug}/${lesson.slug}`}
                    className="flex items-center gap-5 rounded-2xl bg-surface px-6 py-5 transition hover:bg-line"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white font-semibold text-royal">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{lesson.title}</span>
                      <span className="mt-1 block text-sm text-muted">{lesson.description}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>
    </main>
  );
}