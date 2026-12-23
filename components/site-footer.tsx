import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const footerLinks = [
  { href: "/about/", label: "About" },
  { href: "/support/", label: "Customer support" },
  { href: "/visit-checklist/", label: "Visit checklist" },
  { href: "/disclosures/", label: "Disclosures" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/branches/", label: "Branch information" }
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="footer-kicker">Corporate information</span>
          <p>Ashritha Chit Funds</p>
          <span>Part of Ashritha Group</span>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          {footerLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}<ArrowUpRight size={13} /></Link>)}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Ashritha Chit Funds</span>
        <span>Educational information only. Review the applicable agreement and disclosures.</span>
      </div>
    </footer>
  );
}
