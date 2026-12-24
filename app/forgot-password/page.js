import Link from "next/link";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata = {
  title: "Parolni tiklash",
};

export default async function ForgotPasswordPage({ searchParams }) {
  const { expired } = await searchParams;

  return (
    <main className="flex-1 bg-surface px-6 py-16">
      <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 md:p-10">
        <h1 className="text-2xl font-semibold">Parolni tiklash</h1>
        <p className="mt-2 text-sm text-muted">
          Emailingizni yozing, unga yangi parol o'rnatish uchun havola yuboramiz.
        </p>

        {expired && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            Havola eskirgan yoki noto'g'ri. Yangi havola so'rang.
          </p>
        )}

        <div className="mt-8">
          <ForgotPasswordForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          Parol esingizga tushdimi?{" "}
          <Link href="/login" className="font-medium text-royal hover:underline">
            Kirish
          </Link>
        </p>
      </div>
    </main>
  );
}