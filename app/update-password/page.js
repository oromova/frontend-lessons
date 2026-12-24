import { redirect } from "next/navigation";
import UpdatePasswordForm from "@/components/auth/UpdatePasswordForm";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Yangi parol",
  robots: { index: false },
};

export default async function UpdatePasswordPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/forgot-password");

  return (
    <main className="flex-1 bg-surface px-6 py-16">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 md:p-10">
        <h1 className="text-2xl font-semibold">Yangi parol</h1>
        <p className="mt-2 text-sm text-muted">Akkauntingiz uchun yangi parol o'rnating.</p>

        <div className="mt-8">
          <UpdatePasswordForm />
        </div>
      </div>
    </main>
  );
}