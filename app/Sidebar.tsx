"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `block font-semibold transition-all ${
      pathname === path
        ? "bg-white/20 px-3 py-2 rounded-lg text-yellow-300"
        : "hover:text-gray-300"
    }`;

  return (
    <aside className="w-64 bg-gradient-to-b from-[#ff0000] via-[#990000] to-[#000000] text-white p-8">
      <nav className="space-y-6 mt-10">
        <Link href="/" className={linkClass("/")}>Home</Link>
        <Link href="/pengajuan" className={linkClass("/pengajuan")}>Pengajuan</Link>
        <Link href="/tracking" className={linkClass("/tracking")}>Tracking</Link>
        <Link href="#" className="block font-semibold hover:text-gray-300">Check RFID</Link>
        <Link href="#" className="block font-semibold hover:text-gray-300">Lokasi Pengambilan</Link>
      </nav>
    </aside>
  );
}