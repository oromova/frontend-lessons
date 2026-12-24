import { tracks } from "@/data/site";
import { getLessons } from "@/lib/lessons";
import { createClient } from "@/lib/supabase/server";

export async function getAdminData() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { user: null, isAdmin: false };

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) return { user, isAdmin: false };

  const [profilesResult, progressResult] = await Promise.all([
    supabase.from("profiles").select("id, full_name, email, created_at").order("created_at", { ascending: false }),
    supabase.from("lesson_progress").select("user_id, track, lesson, completed_at"),
  ]);

  if (profilesResult.error) console.error(profilesResult.error);
  if (progressResult.error) console.error(progressResult.error);

  return {
    user,
    isAdmin: true,
    profiles: profilesResult.data ?? [],
    rows: progressResult.data ?? [],
  };
}

export async function buildAdminStats(profiles, rows) {
  const lessonTitles = {};
  for (const track of tracks) {
    const lessons = await getLessons(track.slug);
    for (const lesson of lessons) {
      lessonTitles[`${track.slug}/${lesson.slug}`] = `${track.label}: ${lesson.title}`;
    }
  }

  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  const students = profiles.map((profile) => {
    const userRows = rows
      .filter((row) => row.user_id === profile.id)
      .sort((a, b) => new Date(b.completed_at) - new Date(a.completed_at));
    const last = userRows[0];

    return {
      ...profile,
      completedCount: userRows.length,
      lastLesson: last ? (lessonTitles[`${last.track}/${last.lesson}`] ?? `${last.track}/${last.lesson}`) : null,
      lastActive: last?.completed_at ?? null,
    };
  });

  const activeThisWeek = students.filter(
    (student) => student.lastActive && new Date(student.lastActive).getTime() > weekAgo,
  ).length;

  return {
    students,
    totalStudents: profiles.length,
    totalCompleted: rows.length,
    activeThisWeek,
  };
}