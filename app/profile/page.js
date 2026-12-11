import Container from "@/components/ui/Container";

export const metadata = {
  title: "Profil",
  description: "Kurslar bo'yicha o'qish progressingiz.",
  robots: { index: false },
};

export default function ProfilePage() {
  return (
    <main className="bg-surface py-16">
      <Container>
        <h1 className="text-3xl font-bold">Profil</h1>
        <p className="mt-4 text-muted">Bu yerda kurslar bo'yicha progressingiz ko'rinadi.</p>
      </Container>
    </main>
  );
}