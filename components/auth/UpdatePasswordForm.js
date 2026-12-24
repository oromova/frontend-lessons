"use client";

import { useActionState } from "react";
import { updatePassword } from "@/app/auth/actions";
import FormField from "@/components/ui/FormField";

export default function UpdatePasswordForm() {
  const [state, formAction, isPending] = useActionState(updatePassword, null);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormField label="Yangi parol" name="password" type="password" autoComplete="new-password" minLength={8} />
      <FormField
        label="Yangi parolni takrorlang"
        name="confirmPassword"
        type="password"
        autoComplete="new-password"
        minLength={8}
      />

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
        {isPending ? "Saqlanmoqda..." : "Parolni saqlash"}
      </button>
    </form>
  );
}