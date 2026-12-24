"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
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

export async function requestPasswordReset(prevState, formData) {
  const email = formData.get("email")?.toString().trim();
  const values = { email };

  if (!email) {
    return { error: "Emailingizni kiriting.", values };
  }

  const origin = (await headers()).get("origin");
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/auth/confirm?next=/update-password`,
  });

  if (error) {
    console.error(error);
    return { error: "Xat yuborib bo'lmadi. Birozdan keyin qayta urinib ko'ring.", values };
  }

  return {
    success: "Agar bu email ro'yxatdan o'tgan bo'lsa, unga parolni tiklash havolasi yuborildi. Pochtangizni tekshiring.",
    values,
  };
}

export async function updatePassword(prevState, formData) {
  const password = formData.get("password")?.toString();
  const confirmPassword = formData.get("confirmPassword")?.toString();

  if (!password || password.length < 8) {
    return { error: "Parol kamida 8 ta belgidan iborat bo'lishi kerak." };
  }

  if (password !== confirmPassword) {
    return { error: "Parollar bir xil emas." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/forgot-password");

  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    console.error(error);

    if (error.code === "same_password") {
      return { error: "Yangi parol eskisidan farq qilishi kerak." };
    }

    return { error: "Parolni o'zgartirib bo'lmadi. Qayta urinib ko'ring." };
  }

  revalidatePath("/", "layout");
  redirect("/profile");
}