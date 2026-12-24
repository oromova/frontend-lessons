import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const next = searchParams.get("next") ?? "/profile";
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/profile";

  const supabase = await createClient();
  let error = new Error("Missing code or token");

  if (code) {
    ({ error } = await supabase.auth.exchangeCodeForSession(code));
  } else if (tokenHash && type) {
    ({ error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash }));
  }

  if (!error) {
    const target = type === "recovery" ? "/update-password" : safeNext;
    return NextResponse.redirect(`${origin}${target}`);
  }

  console.error(error);
  return NextResponse.redirect(`${origin}/forgot-password?expired=1`);
}