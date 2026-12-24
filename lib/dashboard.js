import { tracks } from "@/data/site";
import { getLessons } from "@/lib/lessons";

export async function buildDashboard(rows) {
  const courses = await Promise.all(
    tracks.map(async (track) => {
      const lessons = await getLessons(track.slug);
      const done = rows.filter((row) => row.track === track.slug).map((row) => row.lesson);
      const completedCount = lessons.filter((lesson) => done.includes(lesson.slug)).length;
      const nextLesson = lessons.find((lesson) => !done.includes(lesson.slug));
      const percent = lessons.length > 0 ? Math.round((completedCount / lessons.length) * 100) : 0;

      return { track, total: lessons.length, completedCount, nextLesson, percent };
    }),
  );

  const totalLessons = courses.reduce((sum, course) => sum + course.total, 0);
  const totalCompleted = courses.reduce((sum, course) => sum + course.completedCount, 0);
  const overallPercent = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const startedCount = courses.filter((course) => course.completedCount > 0).length;

  const lastTrack = rows[0]?.track;
  const continueCourse =
    courses.find((course) => course.track.slug === lastTrack && course.nextLesson) ??
    courses.find((course) => course.nextLesson);

  return { courses, totalLessons, totalCompleted, overallPercent, startedCount, continueCourse };
}