import Link from "next/link";

export default function CourseProgress({ course }) {
  const { track, total, completedCount, nextLesson, percent } = course;

  let action = null;
  if (total > 0 && !nextLesson) {
    action = <span className="text-sm font-semibold text-emerald-700">✓ Tugatilgan</span>;
  } else if (nextLesson) {
    action = (
      <Link
        href={`/learn/${track.slug}/${nextLesson.slug}`}
        className="rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-surface"
      >
        {completedCount > 0 ? "Davom ettirish" : "Boshlash"}
      </Link>
    );
  }

  return (
    <li className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5">
      <span
        aria-hidden="true"
        className={`grid size-11 shrink-0 place-items-center rounded-lg font-mono text-sm [font-variant-ligatures:none] ${track.cover}`}
      >
        {track.mono}
      </span>

      <div className="min-w-40 flex-1">
        <div className="flex justify-between text-sm">
          <span className="font-semibold">{track.label}</span>
          <span className="text-muted">{total > 0 ? `${completedCount}/${total} dars` : "Tez orada"}</span>
        </div>
        <div
          role="progressbar"
          aria-label={`${track.label} progressi`}
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-2 h-2 rounded-full bg-line"
        >
          <div className="h-2 rounded-full bg-navy" style={{ width: `${percent}%` }} />
        </div>
      </div>

      {action && <div className="w-full pl-17 sm:w-36 sm:pl-0 sm:text-right">{action}</div>}
    </li>
  );
}