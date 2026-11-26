"use client";

import { useState } from "react";
import { sendContactMessage } from "@/app/actions/store";
import { STORE_EMAIL, STORE_PHONE } from "@/lib/constants";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-3xl font-semibold">Contact the store</h1>
        <p className="mt-3 text-black/70">
          Ask about an order, product availability, or delivery. We will get back to you as soon as we can.
        </p>
        <p className="mt-6 text-sm">Phone: {STORE_PHONE}</p>
        <p className="text-sm">Email: {STORE_EMAIL}</p>
      </div>
      <form
        className="space-y-4 rounded-3xl bg-paper p-6 shadow-sm"
        action={async (formData) => {
          const result = await sendContactMessage(formData);
          if (!result.ok) {
            setStatus("error");
            setError(result.error);
            return;
          }
          setStatus("ok");
        }}
      >
        <input name="name" required placeholder="Your name" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <input name="email" type="email" required placeholder="Email" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <input name="phone" placeholder="Phone (optional)" className="w-full rounded-xl border border-black/10 px-4 py-3" />
        <textarea name="message" required placeholder="How can we help?" className="min-h-32 w-full rounded-xl border border-black/10 px-4 py-3" />
        <button className="rounded-full bg-green px-5 py-3 text-white">Send message</button>
        {status === "ok" ? <p className="text-sm text-green">Message sent. Thank you.</p> : null}
        {status === "error" ? <p className="text-sm text-red-700">{error}</p> : null}
      </form>
    </div>
  );
}
