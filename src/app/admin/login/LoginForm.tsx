"use client";

import { useState } from "react";
import { adminLogin } from "@/app/actions/admin";

export function LoginForm() {
  const [error, setError] = useState("");

  return (
    <form
      className="w-full max-w-md space-y-4 rounded-3xl bg-paper p-8 shadow-sm"
      action={async (formData) => {
        setError("");
        const result = await adminLogin(formData);
        if (result && !result.ok) setError(result.error);
      }}
    >
      <p className="text-sm uppercase tracking-wide text-green">Pebbles Hovers</p>
      <h1 className="text-2xl font-semibold">Staff login</h1>
      <p className="text-sm text-black/65">This area is for authorised staff only.</p>
      <input name="email" type="email" required placeholder="Email" className="w-full rounded-xl border border-black/10 px-4 py-3" />
      <input name="password" type="password" required placeholder="Password" className="w-full rounded-xl border border-black/10 px-4 py-3" />
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <button className="w-full rounded-full bg-green py-3 text-white">Sign in</button>
      <p className="text-xs text-black/50">Demo: admin@pebbleshovers.com / Admin123!</p>
    </form>
  );
}
