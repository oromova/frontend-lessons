import { redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/auth/actions";

export const metadata = {
  title: "Profil",
  description: "Kurslar bo'yicha o'qish progressingiz.",
  robots: { index: false },
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const name = user.user_metadata.full_name ?? user.email;

  return (
    <main className="bg-surface py-16">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Salom, {name}!</h1>
            <p className="mt-2 text-muted">{user.email}</p>
          </div>

          <form action={logout}>
            <button
              type="submit"
              className="rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-medium hover:bg-line"
            >
              Chiqish
            </button>
          </form>
        </div>

        <p className="mt-10 text-muted">Bu yerda kurslar bo'yicha progressingiz ko'rinadi.</p>
      </Container>
    </main>
  );
}