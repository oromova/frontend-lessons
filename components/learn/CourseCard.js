import Link from "next/link";

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 6 4-6 4z" />
    </svg>
  );
}

export default function CourseCard({ track }) {
  return (
    <Link
      href={`/learn/${track.slug}`}
      className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(40,41,56,0.08)] transition hover:-translate-y-1"
    >
      <div className={`relative grid h-36 place-items-center ${track.cover}`}>
        <span aria-hidden="true" className="font-mono text-5xl font-medium [font-variant-ligatures:none]">
          {track.mono}
        </span>
        <span className="absolute right-3.5 bottom-3 rounded-md bg-navy px-2.5 py-0.5 text-xs font-medium text-white ring-1 ring-white/30">
          {track.level}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 p-6">
        <h3 className="text-xl font-semibold">{track.label}</h3>
        <p className="text-sm leading-relaxed text-muted">{track.description}</p>
        <div className="mt-3 flex gap-5 text-[13px] text-muted">
          <span className="flex items-center gap-1.5">
            <ClockIcon />
            {track.hours} soat
          </span>
          <span className="flex items-center gap-1.5">
            <PlayIcon />
            {track.lessons} dars
          </span>
        </div>
      </div>
    </Link>
  );
}