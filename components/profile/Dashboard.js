import Link from "next/link";
import ProgressRing from "./ProgressRing";
import CourseProgress from "./CourseProgress";

export default function Dashboard({ dashboard }) {
  const { courses, totalLessons, totalCompleted, overallPercent, startedCount, continueCourse } = dashboard;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        {continueCourse ? (
          <section aria-labelledby="continue-title" className="rounded-2xl bg-navy p-7 text-white md:p-8">
            <p className="text-sm text-white/60">{totalCompleted > 0 ? "Davom ettiring" : "Boshlang"}</p>
            <h2 id="continue-title" className="mt-2 text-2xl font-semibold">
              {continueCourse.track.label}: {continueCourse.nextLesson.title}
            </h2>
            <p className="mt-2 text-white/70">
              {continueCourse.completedCount}/{continueCourse.total} dars tugatilgan
            </p>
            <Link
              href={`/learn/${continueCourse.track.slug}/${continueCourse.nextLesson.slug}`}
              className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-navy hover:brightness-95"
            >
              {totalCompleted > 0 ? "Davom ettirish →" : "Birinchi darsni boshlash →"}
            </Link>
          </section>
        ) : (
          <section className="rounded-2xl bg-navy p-8 text-white">
            <h2 className="text-2xl font-semibold">Barcha darslar tugatildi! 🎉</h2>
            <p className="mt-2 text-white/70">Yangi darslar qo'shilishi bilan shu yerda ko'rinadi.</p>
          </section>
        )}

        <section aria-labelledby="overall-title" className="flex items-center gap-6 rounded-2xl bg-white p-7">
          <ProgressRing percent={overallPercent} />
          <div>
            <h2 id="overall-title" className="font-semibold">
              Umumiy progress
            </h2>
            <p className="mt-1 text-sm text-muted">
              {totalCompleted}/{totalLessons} dars
            </p>
            <p className="text-sm text-muted">{startedCount} ta kurs boshlangan</p>
          </div>
        </section>
      </div>

      <section aria-labelledby="courses-progress-title" className="rounded-2xl bg-white px-7 py-4">
        <h2 id="courses-progress-title" className="pt-3 text-lg font-semibold">
          Kurslarim
        </h2>
        <ul className="divide-y divide-line">
          {courses.map((course) => (
            <CourseProgress key={course.track.slug} course={course} />
          ))}
        </ul>
      </section>
    </div>
  );
}