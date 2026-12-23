"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getLesson, getLessons } from "@/lib/lessons";

export async function completeLesson(track, lesson) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const mdx = await getLesson(track, lesson);
  if (!mdx) return;

  const { error } = await supabase.from("lesson_progress").insert({ track, lesson });

  if (error && error.code !== "23505") {
    console.error(error);
    return;
  }

  const lessons = await getLessons(track);
  const index = lessons.findIndex((item) => item.slug === lesson);
  const next = lessons[index + 1];

  revalidatePath(`/learn/${track}`, "layout");
  redirect(next ? `/learn/${track}/${next.slug}` : `/learn/${track}`);
}