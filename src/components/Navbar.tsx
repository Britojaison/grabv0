"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/recipes", label: "Recipes" },
  { href: "/about", label: "About Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        scrolled
          ? "bg-[#0d1f0f]/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-[#f6d80e] rounded-full flex items-center justify-center font-medium text-[#136a36] text-lg transition-transform group-hover:scale-110">
            G
          </div>
          <span
            className="text-2xl tracking-tight text-white font-kura"
            style={{ letterSpacing: "-0.02em" }}
          >
            grabv
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`hover-underline text-sm font-medium uppercase tracking-widest transition-colors ${
                pathname === l.href
                  ? "text-[#f6d80e]"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/products"
            className="ml-4 bg-[#f6d80e] text-[#136a36] px-5 py-2 rounded-full text-sm font-medium uppercase tracking-widest hover:bg-[#f70132] hover:text-white transition-[transform,background-color,color,border-color] duration-300 hover:scale-105"
          >
            Shop Now
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-[max-height,opacity] duration-500 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-[#0d1f0f] px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-sm font-semibold uppercase tracking-widest py-2 border-b border-white/10 ${
                pathname === l.href ? "text-[#f6d80e]" : "text-white/80"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/products"
            onClick={() => setOpen(false)}
            className="mt-2 bg-[#f6d80e] text-[#136a36] px-5 py-3 rounded-full text-sm font-medium uppercase tracking-widest text-center"
          >
            Shop Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
