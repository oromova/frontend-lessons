"use client";

import { useFormStatus } from "react-dom";

export default function SubmitButton({ children, pendingText, className = "" }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={`disabled:opacity-60 ${className}`}>
      {pending ? pendingText : children}
    </button>
  );
}