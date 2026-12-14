import Link from "next/link";
import Container from "@/components/ui/Container";
import CourseCard from "@/components/learn/CourseCard";
import { tracks } from "@/data/site";

export default function Courses() {
  return (
    <section aria-labelledby="courses-title" className="pb-20 md:pb-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="courses-title" className="text-3xl font-semibold md:text-4xl">
            Qayerdan boshlashni tanlang
          </h2>
          <Link href="/learn" className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy hover:brightness-95">
            Barcha darslar
          </Link>
        </div>

        <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track) => (
            <li key={track.slug}>
              <CourseCard track={track} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}