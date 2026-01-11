"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/clothes", label: "Clothes" },
    { href: "/toys", label: "Toys" },
    { href: "/about", label: "About Lucky" },
  ];

  return (
    <nav className="bg-gradient-to-r from-[#fbcfe8] to-[#99f6e4] shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl">🐕</span>
            <span className="text-xl font-bold text-gray-800">Lucky&apos;s Guide</span>
          </Link>
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-gray-700 hover:text-gray-900 transition-colors ${
                  pathname === link.href ? "font-semibold text-gray-900" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
