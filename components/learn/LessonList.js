import Link from "next/link";

export default function LessonList({ track, lessons, currentSlug }) {
  return (
    <ol className="flex flex-col gap-1">
      {lessons.map((lesson, index) => {
        const isCurrent = lesson.slug === currentSlug;

        return (
          <li key={lesson.slug}>
            <Link
              href={`/learn/${track.slug}/${lesson.slug}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                isCurrent ? "bg-navy font-semibold text-white" : "text-ink hover:bg-surface"
              }`}
            >
              <span
                className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${
                  isCurrent ? "bg-accent text-navy" : "bg-surface text-muted"
                }`}
              >
                {index + 1}
              </span>
              {lesson.title}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}