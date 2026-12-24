"use client";

import { useActionState } from "react";
import { signup } from "@/app/auth/actions";
import FormField from "@/components/ui/FormField";

export default function SignupForm() {
  const [state, formAction, isPending] = useActionState(signup, null);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormField label="Ismingiz" name="name" autoComplete="name" defaultValue={state?.values?.name} />
      <FormField label="Email" name="email" type="email" autoComplete="email" defaultValue={state?.values?.email} />
      <FormField label="Parol" name="password" type="password" autoComplete="new-password" minLength={8} />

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
        {isPending ? "Yuborilmoqda..." : "Ro'yxatdan o'tish"}
      </button>
    </form>
  );
}