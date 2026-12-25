import Link from "next/link";
import { siteConfig, toolItems } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-6 py-8 text-center">
      <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
        &copy; {new Date().getFullYear()} {siteConfig.name}. All Rights
        Reserved.
      </p>
      <ul className="mt-2 flex list-none justify-center gap-4 p-0 text-sm">
        {toolItems.map((item) => (
          <li key={item.href}>
            <Link href={item.href} style={{ color: "var(--color-text-muted)" }}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
