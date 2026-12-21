import Link from "next/link";

export default function LessonNav({ track, prev, next }) {
  return (
    <nav aria-label="Darslar orasida o'tish" className="flex flex-wrap justify-between gap-3">
      {prev ? (
        <Link
          href={`/learn/${track.slug}/${prev.slug}`}
          className="rounded-lg border border-line bg-white px-6 py-3 text-sm font-medium hover:bg-surface"
        >
          ← Oldingi
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link
          href={`/learn/${track.slug}/${next.slug}`}
          className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy hover:brightness-95"
        >
          Keyingisi →
        </Link>
      ) : (
        <Link
          href={`/learn/${track.slug}`}
          className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy hover:brightness-95"
        >
          Kursni yakunlash ✓
        </Link>
      )}
    </nav>
  );
}