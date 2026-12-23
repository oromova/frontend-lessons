import Link from "next/link";

export default function LessonList({ track, lessons, currentSlug, completed = [] }) {
  return (
    <ol className="flex flex-col gap-1">
      {lessons.map((lesson, index) => {
        const isCurrent = lesson.slug === currentSlug;
        const isDone = completed.includes(lesson.slug);

        let badgeClass = "bg-surface text-muted";
        if (isDone) badgeClass = "bg-emerald-500 text-white";
        if (isCurrent) badgeClass = "bg-accent text-navy";

        return (
          <li key={lesson.slug}>
            <Link
              href={`/learn/${track.slug}/${lesson.slug}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                isCurrent ? "bg-navy font-semibold text-white" : "text-ink hover:bg-surface"
              }`}
            >
              <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${badgeClass}`}>
                {isDone && !isCurrent ? "✓" : index + 1}
              </span>
              {lesson.title}
              {isDone && <span className="sr-only">(tugatilgan)</span>}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}