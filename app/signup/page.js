import Link from "next/link";
import SignupForm from "@/components/auth/SignupForm";

export const metadata = {
  title: "Ro'yxatdan o'tish",
};

export default function SignupPage() {
  return (
    <main className="flex-1 bg-surface px-6 py-16">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 md:p-10">
        <h1 className="text-2xl font-semibold">Ro'yxatdan o'tish</h1>
        <p className="mt-2 text-sm text-muted">Progressingiz saqlanishi uchun akkaunt yarating.</p>

        <div className="mt-8">
          <SignupForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Akkauntingiz bormi?{" "}
          <Link href="/login" className="font-medium text-royal hover:underline">
            Kirish
          </Link>
        </p>
      </div>
    </main>
  );
}