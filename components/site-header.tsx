"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/examples/", label: "Examples" },
  { href: "/questions/", label: "Questions" },
  { href: "/branches/", label: "Branches" }
];

function isActiveLink(pathname: string, href: string): boolean {
  const route = href.replace(/\/$/, "");
  if (!route) return pathname === "/";
  return pathname === route || pathname.startsWith(`${route}/`);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-lockup" href="/" aria-label="Ashritha Chit Funds home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><span>A</span></span>
          <span className="brand-type"><strong>Ashritha</strong><small>CHIT FUNDS <i>·</i> PART OF ASHRITHA GROUP</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`primary-nav${open ? " is-open" : ""}`} aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isActiveLink(pathname, link.href) ? "page" : undefined} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link className="support-link" href="/support/" onClick={() => setOpen(false)}>Help <ArrowUpRight size={14} /></Link>
        </nav>
      </div>
    </header>
  );
}
