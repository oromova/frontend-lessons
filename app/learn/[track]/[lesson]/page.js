import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import LessonList from "@/components/learn/LessonList";
import LessonNav from "@/components/learn/LessonNav";
import { tracks, getTrack } from "@/data/site";
import { getLesson, getLessons } from "@/lib/lessons";
import { getTrackProgress } from "@/lib/progress";
import { completeLesson } from "@/app/learn/actions";

export async function generateStaticParams() {
  const params = [];

  for (const track of tracks) {
    const lessons = await getLessons(track.slug);
    for (const lesson of lessons) {
      params.push({ track: track.slug, lesson: lesson.slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }) {
  const { track, lesson } = await params;
  const mdx = await getLesson(track, lesson);

  if (!mdx) return {};

  return mdx.metadata;
}

export default async function LessonPage({ params }) {
  const { track: trackSlug, lesson: lessonSlug } = await params;
  const track = getTrack(trackSlug);
  const mdx = await getLesson(trackSlug, lessonSlug);

  if (!track || !mdx) notFound();

  const { default: Content, metadata } = mdx;
  const lessons = await getLessons(trackSlug);
  const index = lessons.findIndex((lesson) => lesson.slug === lessonSlug);
  const prev = lessons[index - 1];
  const next = lessons[index + 1];

  const { user, completed } = await getTrackProgress(trackSlug);
  const isCompleted = completed.includes(lessonSlug);
  const completeAction = completeLesson.bind(null, trackSlug, lessonSlug);

  return (
    <main className="bg-surface">
      <Container className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-[280px_1fr] lg:py-14">
        <aside aria-label={`${track.label} kursi darslari`} className="hidden lg:block">
          <div className="sticky top-6 rounded-2xl bg-white p-5">
            <Link href={`/learn/${track.slug}`} className="block px-3 font-semibold text-royal hover:underline">
              {track.label} kursi
            </Link>
            <div className="mt-4">
              <LessonList track={track} lessons={lessons} currentSlug={lessonSlug} completed={completed} />
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <details className="mb-6 rounded-2xl bg-white p-4 lg:hidden">
            <summary className="cursor-pointer font-semibold text-royal">
              {track.label} kursi · {index + 1}/{lessons.length}-dars
            </summary>
            <div className="mt-4">
              <LessonList track={track} lessons={lessons} currentSlug={lessonSlug} completed={completed} />
            </div>
          </details>

          <p className="text-sm text-muted">
            {track.label} · {index + 1}-dars
          </p>
          <h1 className="mt-1 text-3xl font-semibold md:text-4xl">{metadata.title}</h1>

          <article className="prose mt-8 max-w-none rounded-2xl bg-white p-6 md:p-9 prose-headings:font-semibold prose-a:text-royal prose-pre:bg-navy-light prose-code:before:content-none prose-code:after:content-none">
            <Content />
          </article>

          <div className="mt-8">
            <LessonNav
              track={track}
              prev={prev}
              next={next}
              isLoggedIn={Boolean(user)}
              isCompleted={isCompleted}
              completeAction={completeAction}
            />
          </div>
        </div>
      </Container>
    </main>
  );
}