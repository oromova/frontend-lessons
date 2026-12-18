import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";

async function getLesson(track, lesson) {
  try {
    return await import(`@/content/lessons/${track}/${lesson}.mdx`);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { track, lesson } = await params;
  const mdx = await getLesson(track, lesson);

  if (!mdx) return {};

  return mdx.metadata;
}

export default async function LessonPage({ params }) {
  const { track, lesson } = await params;
  const mdx = await getLesson(track, lesson);

  if (!mdx) notFound();

  const { default: Content, metadata } = mdx;

  return (
    <main>
      <Container className="py-12 md:py-16">
        <article className="prose max-w-3xl prose-headings:font-semibold prose-a:text-royal prose-pre:bg-navy-light prose-code:before:content-none prose-code:after:content-none">
          <h1>{metadata.title}</h1>
          <Content />
        </article>
      </Container>
    </main>
  );
}