"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/app/settings", label: "General" },
  { href: "/app/settings/billing", label: "Billing" },
];

export function SettingsNavigation() {
  const pathname = usePathname();
  return <nav className="settings-navigation" aria-label="Settings navigation">
    {links.map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
  </nav>;
}
