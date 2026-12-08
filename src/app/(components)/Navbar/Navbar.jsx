'use client';
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FaBars, FaTimes } from "react-icons/fa";
import "../style.css";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-black/80 backdrop-blur-md border-b border-zinc-800/60">
      <div className="container flex items-center justify-between h-[75px]">
        <Link href="/" className="text-white text-xl font-bold kanit-medium">
          Rana Adeel<span className="text-[#02AAF1]">.</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "active font-semibold"
                  : "text-white hover:text-[#02AAF1] transition-colors"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center h-10 px-5 text-sm font-semibold text-black rounded-2xl bg-[#02AAF1]"
        >
          Hire Me
        </Link>
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-xl p-2"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-zinc-800 bg-black px-6 py-4 flex flex-col gap-3 text-white">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={pathname === link.href ? "active font-semibold" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
