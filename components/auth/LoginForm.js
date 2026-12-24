"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login } from "@/app/auth/actions";
import FormField from "@/components/ui/FormField";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, null);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormField label="Email" name="email" type="email" autoComplete="email" defaultValue={state?.values?.email} />
      <FormField label="Parol" name="password" type="password" autoComplete="current-password" />
      <Link href="/forgot-password" className="-mt-2 self-end text-sm font-medium text-royal hover:underline">
        Parolni unutdingizmi?
      </Link>

      {state?.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 rounded-lg bg-accent px-6 py-3 font-semibold text-navy hover:brightness-95 disabled:opacity-60"
      >
        {isPending ? "Kirilmoqda..." : "Kirish"}
      </button>
    </form>
  );
}