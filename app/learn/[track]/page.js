import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import { tracks } from "@/data/site";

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

      <Container className="py-16 md:py-20">
        <p className="text-muted">Darslar ro'yxati shu yerda bo'ladi.</p>
      </Container>
    </main>
  );
}