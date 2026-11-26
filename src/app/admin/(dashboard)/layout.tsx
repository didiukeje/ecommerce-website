import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { adminLogout } from "@/app/actions/admin";

const links = [
  ["Overview", "/admin"],
  ["Products", "/admin/products"],
  ["Categories", "/admin/categories"],
  ["Inventory", "/admin/inventory"],
  ["Orders", "/admin/orders"],
  ["Reports", "/admin/reports"],
  ["Messages", "/admin/messages"],
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="min-h-screen bg-[#efe8da] md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-green p-5 text-white">
        <p className="text-lg font-semibold">Admin</p>
        <p className="mt-1 text-xs text-white/70">{admin.email}</p>
        <nav className="mt-6 grid gap-2 text-sm">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg px-3 py-2 hover:bg-white/10">
              {label}
            </Link>
          ))}
        </nav>
        <form action={adminLogout} className="mt-8">
          <button className="text-sm text-gold">Sign out</button>
        </form>
        <Link href="/" className="mt-4 block text-sm text-white/70">Back to store</Link>
      </aside>
      <div className="p-6">{children}</div>
    </div>
  );
}
