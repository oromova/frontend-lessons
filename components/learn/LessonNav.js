import Link from "next/link";
import SubmitButton from "@/components/ui/SubmitButton";

const primaryButton = "rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy hover:brightness-95";

export default function LessonNav({ track, prev, next, isLoggedIn, isCompleted, completeAction }) {
  const nextHref = next ? `/learn/${track.slug}/${next.slug}` : `/learn/${track.slug}`;
  const nextLabel = next ? "Keyingisi →" : "Kurs sahifasiga qaytish";

  return (
    <div className="flex flex-col gap-4">
      <nav aria-label="Darslar orasida o'tish" className="flex flex-wrap items-center justify-between gap-3">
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

        {isLoggedIn && !isCompleted ? (
          <form action={completeAction}>
            <SubmitButton pendingText="Saqlanmoqda..." className={primaryButton}>
              {next ? "Tugatdim, keyingisi →" : "Tugatdim, kursni yakunlash ✓"}
            </SubmitButton>
          </form>
        ) : (
          <Link href={nextHref} className={primaryButton}>
            {nextLabel}
          </Link>
        )}
      </nav>

      {isCompleted && <p className="text-right text-sm font-medium text-emerald-700">✓ Bu dars tugatilgan</p>}

      {!isLoggedIn && (
        <p className="text-right text-sm text-muted">
          Progressingiz saqlanishi uchun{" "}
          <Link href="/login" className="font-medium text-royal hover:underline">
            kiring
          </Link>
          .
        </p>
      )}
    </div>
  );
}