export default function ProgressRing({ percent }) {
  return (
    <div
      role="img"
      aria-label={`Umumiy progress: ${percent}%`}
      className="grid size-28 shrink-0 place-items-center rounded-full"
      style={{ background: `conic-gradient(var(--color-royal) ${percent}%, var(--color-line) 0)` }}
    >
      <div className="grid size-20 place-items-center rounded-full bg-white">
        <span className="text-2xl font-semibold">{percent}%</span>
      </div>
    </div>
  );
}