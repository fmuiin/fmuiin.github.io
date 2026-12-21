"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { siteConfig, navItems } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{ backgroundColor: "var(--c-nav)" }}
    >
      <div className="mx-auto max-w-[1200px] flex items-center justify-between px-6 py-3">
        {/* Logo / Name */}
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-heading text-lg no-underline hover:no-underline"
          style={{ color: "var(--color-heading)" }}
        >
          <Image
            src="/images/fathul.png"
            alt=""
            width={36}
            height={36}
            className="rounded-xl"
          />
          {siteConfig.name}
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-xl px-3 py-2 text-[15px] font-semibold transition-colors no-underline hover:no-underline hover:bg-[var(--c-hover)] ${
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "bg-[var(--c-hover)]"
                  : ""
              }`}
              style={{
                color:
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "var(--color-primary)"
                    : "var(--color-text)",
              }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 p-2 text-text-muted hover:text-text transition-colors"
            style={{ color: "var(--color-text-muted)" }}
            aria-label="View source on GitHub"
          >
            <Code2 size={18} />
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="-mr-2 p-2 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          style={{ color: "var(--color-text)" }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2 font-semibold no-underline"
              style={{
                color:
                  pathname === item.href || pathname.startsWith(item.href + "/")
                    ? "var(--color-primary)"
                    : "var(--color-text)",
              }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm flex items-center gap-2 no-underline"
            style={{ color: "var(--color-text-muted)" }}
          >
            <Code2 size={16} /> Source
          </a>
        </div>
      )}
    </nav>
  );
}
