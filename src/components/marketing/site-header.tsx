"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { VaultLogo } from "@/components/vault-logo";

const links = [["Product", "#product"], ["Solutions", "#solutions"], ["Pricing", "#pricing"], ["About", "#about"]];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" id="top" onKeyDown={(event) => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="site-wrap header-inner">
        <a href="#top" aria-label="Vault home"><VaultLogo variant="light" decorative className="site-logo" /></a>
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((current) => !current)}>
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
        <nav id="primary-nav" className="site-nav" data-open={open} aria-label="Main navigation">
          <div className="nav-links">
            {links.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}
          </div>
          <div className="nav-actions">
            <a href="#availability" onClick={() => setOpen(false)}>Sign in</a>
            <a href="#availability" className="marketing-button primary" onClick={() => setOpen(false)}>Get started</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
