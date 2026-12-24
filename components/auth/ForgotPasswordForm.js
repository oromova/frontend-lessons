"use client";

import { useActionState } from "react";
import { requestPasswordReset } from "@/app/auth/actions";
import FormField from "@/components/ui/FormField";

export default function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(requestPasswordReset, null);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <FormField label="Email" name="email" type="email" autoComplete="email" defaultValue={state?.values?.email} />

      {state?.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      {state?.success && (
        <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {state.success}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 rounded-lg bg-accent px-6 py-3 font-semibold text-navy hover:brightness-95 disabled:opacity-60"
      >
        {isPending ? "Yuborilmoqda..." : "Havola yuborish"}
      </button>
    </form>
  );
}