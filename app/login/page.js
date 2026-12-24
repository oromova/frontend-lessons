import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Kirish",
};

export default function LoginPage() {
  return (
    <main className="flex-1 bg-surface px-6 py-16">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 md:p-10">
        <h1 className="text-2xl font-semibold">Kirish</h1>
        <p className="mt-2 text-sm text-muted">To'xtagan joyingizdan davom eting.</p>

        <div className="mt-8">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Akkauntingiz yo'qmi?{" "}
          <Link href="/signup" className="font-medium text-royal hover:underline">
            Ro'yxatdan o'tish
          </Link>
        </p>
      </div>
    </main>
  );
}