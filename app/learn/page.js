import Container from "@/components/ui/Container";
import CourseCard from "@/components/learn/CourseCard";
import { tracks, getTrack } from "@/data/site";

export const metadata = {
  title: "Darslar",
  description: "HTML, CSS, JavaScript, React, Next.js va TypeScript bo'yicha o'zbek tilidagi bepul kurslar.",
};

export default function LearnPage() {
  const totalLessons = tracks.reduce((sum, track) => sum + track.lessons, 0);

  return (
    <main>
      <section className="bg-navy text-white">
        <Container className="py-16 md:py-20">
          <h1 className="text-3xl font-bold md:text-4xl">Darslar</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
            {tracks.length} ta kurs, {totalLessons} ta dars. Kurslarni tartib bilan o'ting: har biri oldingisidagi
            bilimga tayanadi.
          </p>
        </Container>
      </section>

      <section aria-labelledby="courses-list-title">
        <Container className="py-16 md:py-20">
          <h2 id="courses-list-title" className="sr-only">
            Kurslar ro'yxati
          </h2>
          <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => (
              <li key={track.slug}>
                <CourseCard track={track} />
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </main>
  );
}