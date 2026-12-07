"use client";

import { useRef, useState, type ReactNode } from "react";

type ActionResult = { ok: boolean; error?: string };

export function ActionForm({
  action,
  className,
  children,
  resetOnSuccess = false,
}: {
  action: (formData: FormData) => Promise<ActionResult>;
  className?: string;
  children: ReactNode;
  resetOnSuccess?: boolean;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");

  return (
    <form
      ref={formRef}
      className={className}
      action={async (formData) => {
        setError("");
        const result = await action(formData);
        if (!result.ok) {
          setError(result.error ?? "Something went wrong.");
          return;
        }
        if (resetOnSuccess) formRef.current?.reset();
      }}
    >
      {children}
      {error ? <p className="col-span-full w-full text-sm text-red-700">{error}</p> : null}
    </form>
  );
}
