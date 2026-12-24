import { notFound, redirect } from "next/navigation";
import Container from "@/components/ui/Container";
import AdminView from "@/components/admin/AdminView";
import { getAdminData, buildAdminStats } from "@/lib/admin";

export const metadata = {
  title: "Admin",
  robots: { index: false },
};

export default async function AdminPage() {
  const { user, isAdmin, profiles, rows } = await getAdminData();

  if (!user) redirect("/login");
  if (!isAdmin) notFound();

  const stats = await buildAdminStats(profiles, rows);

  return (
    <main className="bg-surface py-12 md:py-16">
      <Container>
        <h1 className="mb-8 text-3xl font-bold">Admin panel</h1>
        <AdminView stats={stats} />
      </Container>
    </main>
  );
}