import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpenCheck, CircleHelp, FileText, ShieldCheck } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Ashritha",
  description: "Learn about Ashritha Chit Funds, part of Ashritha Group, and the educational information available on this website."
};

export default function AboutPage() {
  return <div className="page-shell">
    <PageIntro eyebrow="About Ashritha" title={<>Ashritha Chit Funds<br /><em>at a glance.</em></>} description="Ashritha Chit Funds is part of Ashritha Group. This website provides corporate information and educational resources about chit fund concepts." number="01" />
    <section className="about-statement"><span className="eyebrow">Company introduction</span><div><h2>Information about<br /><em>chit arrangements.</em></h2><p>This website explains common chit fund terms, outlines how an arrangement may work at a general level, and presents fictional calculations as educational examples.</p><p>It also provides customer questions, preparation resources and support guidance. The specific terms, selection procedure, payment instructions and obligations for any actual arrangement must be confirmed from its approved agreement and company disclosures.</p></div></section>
    <section className="about-values"><div><span className="eyebrow">Our approach to information</span><h2>Useful context.<br /><em>Clear limits.</em></h2><p className="about-approach-note">These are standards for the information on this website, not unverified claims about company history, performance or regulatory status.</p></div><div className="about-value-list"><article><BookOpenCheck size={20} /><div><h3>Explain the terminology</h3><p>Define subscribers, tickets, contributions, selection, discount and continuing obligations in plain language.</p></div></article><article><FileText size={20} /><div><h3>Show the assumptions</h3><p>Keep example inputs and calculations visible, and label all sample figures as fictional.</p></div></article><article><ShieldCheck size={20} /><div><h3>Separate illustration from terms</h3><p>Do not present examples as current plans, offers, payouts or actual customer obligations.</p></div></article><article><CircleHelp size={20} /><div><h3>Help customers prepare</h3><p>Offer questions and links to the agreement, disclosures and verified support details.</p></div></article></div></section>
    <section className="about-links"><span className="eyebrow">Continue exploring</span><div><Link href="/disclosures/">Disclosures <ArrowUpRight size={16} /></Link><Link href="/support/">Customer support <ArrowUpRight size={16} /></Link><Link href="/privacy/">Privacy information <ArrowUpRight size={16} /></Link></div></section>
    <Note>Approved company mission and vision statements, legal entity details, registration information, regulatory status and management details were not supplied. Add company-specific statements only after verification and approval.</Note>
  </div>;
}
