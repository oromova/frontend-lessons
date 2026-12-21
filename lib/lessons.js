import fs from "node:fs/promises";
import path from "node:path";

const LESSONS_DIR = path.join(process.cwd(), "content", "lessons");

export async function getLesson(track, slug) {
  try {
    return await import(`@/content/lessons/${track}/${slug}.mdx`);
  } catch {
    return null;
  }
}

export async function getLessons(track) {
  let files;
  try {
    files = await fs.readdir(path.join(LESSONS_DIR, track));
  } catch {
    return [];
  }

  const lessons = await Promise.all(
    files
      .filter((file) => file.endsWith(".mdx"))
      .map(async (file) => {
        const slug = file.replace(".mdx", "");
        const { metadata } = await getLesson(track, slug);
        return { slug, ...metadata };
      }),
  );

  return lessons.sort((a, b) => a.order - b.order);
}