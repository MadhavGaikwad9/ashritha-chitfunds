import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";

export function PageIntro({ eyebrow, title, description, number }: { eyebrow: string; title: ReactNode; description: string; number?: string }) {
  return (
    <section className="page-intro">
      <div className="intro-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {number && <span className="intro-number" aria-hidden="true">{number}</span>}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, text, href, linkLabel }: { eyebrow?: string; title: string; text?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {href && <Link className="text-link" href={href}>{linkLabel ?? "Explore"} <ArrowRight size={16} /></Link>}
    </div>
  );
}

export function ButtonLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link className={`button${secondary ? " button-secondary" : ""}`} href={href}>{children}<ArrowDownRight size={16} /></Link>;
}

export function Note({ children }: { children: ReactNode }) {
  return <aside className="note"><span className="note-mark" aria-hidden="true">i</span><p>{children}</p></aside>;
}
