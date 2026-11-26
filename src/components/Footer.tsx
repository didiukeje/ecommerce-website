import Link from "next/link";
import { STORE_ADDRESS, STORE_EMAIL, STORE_NAME, STORE_PHONE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-black/8 bg-green text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{STORE_NAME}</p>
          <p className="mt-2 max-w-sm text-sm text-white/80">
            An online store with inventory tracking, so customers see what is available and staff can manage stock from one dashboard.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Visit</p>
          <p className="mt-2 text-white/80">{STORE_ADDRESS}</p>
          <p className="mt-1 text-white/80">{STORE_PHONE}</p>
          <p className="mt-1 text-white/80">{STORE_EMAIL}</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">Help</p>
          <Link href="/categories" className="mt-2 block text-white/80">Browse categories</Link>
          <Link href="/contact" className="mt-1 block text-white/80">Contact us</Link>
          <Link href="/admin/login" className="mt-1 block text-white/80">Staff login</Link>
        </div>
      </div>
    </footer>
  );
}
