import { redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import Dashboard from "@/components/profile/Dashboard";
import { logout } from "@/app/auth/actions";
import { getAllProgress } from "@/lib/progress";
import { buildDashboard } from "@/lib/dashboard";

export const metadata = {
  title: "Profil",
  description: "Kurslar bo'yicha o'qish progressingiz.",
  robots: { index: false },
};

export default async function ProfilePage() {
  const { user, rows } = await getAllProgress();

  if (!user) redirect("/login");

  const name = user.user_metadata.full_name ?? user.email;
  const dashboard = await buildDashboard(rows);

  return (
    <main className="bg-surface py-12 md:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Salom, {name}!</h1>
            <p className="mt-1 text-muted">{user.email}</p>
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

        <Dashboard dashboard={dashboard} />
      </Container>
    </main>
  );
}