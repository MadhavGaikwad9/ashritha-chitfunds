import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileWarning } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";

export const metadata: Metadata = {
  title: "Disclosures",
  description: "Educational example disclaimers and company information that requires verification and approval before publication."
};

export default function DisclosuresPage() {
  return <div className="page-shell legal-page">
    <PageIntro eyebrow="Customer resources" title={<>Important information,<br /><em>clearly set apart.</em></>} description="Disclosure and legal text needs company verification and approval before publication." number="08" />
    <div className="draft-banner"><FileWarning size={20} /><div><strong>Draft — requires approval</strong><p>The legal and policy copy on this page is a placeholder for review, not approved company disclosure.</p></div></div>
    <section className="legal-section"><span className="eyebrow">Educational illustrations</span><h2>Examples are not offers.</h2><p>Financial examples on this website are fictional educational illustrations. They are not available chit schemes, offers, quotes or promised payouts. They do not describe an actual arrangement or an individual&apos;s eligibility.</p><p>Gross amount, net illustration and actual customer payment obligations are distinct. The illustrative calculations do not include or establish actual fees, deductions, payment timing, selection rules or ongoing responsibilities.</p></section>
    <section className="legal-section"><span className="eyebrow">Company information</span><h2>Details must be verified.</h2><p>Company identity, legal entity details, registration information, regulatory status, official contact information, branch locations and grievance channels must be confirmed against approved company records before publication.</p><p>No registration, approval, guarantee, operating history or official contact detail is asserted on this website.</p></section>
    <section className="legal-section"><span className="eyebrow">Legal information</span><h2>For review and completion.</h2><p>Applicable terms, statutory disclosures and complaint or grievance information are not supplied here. Replace this draft with content reviewed by the company and qualified legal advisers before the website is published.</p><Link className="text-link" href="/support/">Customer support information <ArrowUpRight size={15} /></Link></section>
    <Note>Publication requires verification of company information, applicable legal requirements, approved disclosures and official contact details.</Note>
  </div>;
}
