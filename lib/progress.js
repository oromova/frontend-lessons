import { createClient } from "@/lib/supabase/server";

export async function getTrackProgress(track) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { user: null, completed: [] };

  const { data, error } = await supabase
    .from("lesson_progress")
    .select("lesson")
    .eq("user_id", user.id)
    .eq("track", track);

  if (error) {
    console.error(error);
    return { user, completed: [] };
  }

  return { user, completed: data.map((row) => row.lesson) };
}

export async function getAllProgress() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { user: null, rows: [] };

  const { data, error } = await supabase
    .from("lesson_progress")
    .select("track, lesson, completed_at")
    .eq("user_id", user.id)
    .order("completed_at", { ascending: false });

  if (error) {
    console.error(error);
    return { user, rows: [] };
  }

  return { user, rows: data };
}