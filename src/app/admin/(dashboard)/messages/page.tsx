import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold">Customer messages</h1>
      {messages.length === 0 ? <p>No messages yet.</p> : null}
      {messages.map((message) => (
        <article key={message.id} className="rounded-2xl bg-paper p-5 shadow-sm">
          <p className="font-medium">{message.name}</p>
          <p className="text-sm text-black/60">{message.email} {message.phone ? `· ${message.phone}` : ""}</p>
          <p className="mt-3">{message.message}</p>
          <p className="mt-2 text-xs text-black/50">{new Date(message.createdAt).toLocaleString("en-NG")}</p>
        </article>
      ))}
    </div>
  );
}
