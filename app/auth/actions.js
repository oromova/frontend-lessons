"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signup(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();
  const values = { name, email };

  if (!name || !email || !password) {
    return { error: "Barcha maydonlarni to'ldiring.", values };
  }

  if (password.length < 8) {
    return { error: "Parol kamida 8 ta belgidan iborat bo'lishi kerak.", values };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  });

  if (error) {
    console.error(error);

    if (error.code === "user_already_exists") {
      return { error: "Bu email bilan allaqachon ro'yxatdan o'tilgan.", values };
    }

    return { error: "Ro'yxatdan o'tib bo'lmadi. Qayta urinib ko'ring.", values };
  }

  revalidatePath("/", "layout");
  redirect("/profile");
}

export async function login(prevState, formData) {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();
  const values = { email };

  if (!email || !password) {
    return { error: "Email va parolni kiriting.", values };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    console.error(error);
    return { error: "Email yoki parol noto'g'ri.", values };
  }

  revalidatePath("/", "layout");
  redirect("/profile");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();

  revalidatePath("/", "layout");
  redirect("/");
}