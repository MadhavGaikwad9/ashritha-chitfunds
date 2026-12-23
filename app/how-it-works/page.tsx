import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, CircleHelp, FileText, WalletCards } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";
import { HowItWorksWalkthrough } from "@/components/how-it-works-walkthrough";

export const metadata: Metadata = {
  title: "How chit funds work",
  description: "A plain-language customer guide to chit fund participation, contributions, selection, documentation and continuing responsibilities."
};

const steps = [
  ["01", "Subscribers and tickets", "Subscribers participate through tickets. The number of tickets, term and associated rights and obligations are described in the arrangement agreement."],
  ["02", "Monthly contributions", "Each subscriber contributes according to the agreed amount and schedule. The agreement sets out when contributions are due and how they are handled."],
  ["03", "Selection process", "A subscriber is selected according to the process in the agreement and applicable requirements. Do not assume one method applies to every arrangement."],
  ["04", "Gross amount", "The gross amount is a total before any discount. It is a useful part of an illustration, but is not automatically a take-home amount."],
  ["05", "Discount and net amount", "A discount may affect the amount distributed under the applicable terms. In the simple educational examples here, net illustration equals gross amount minus illustrative discount."],
  ["06", "Continuing obligations", "Being selected does not necessarily end future contributions or other obligations. Confirm continuing responsibilities in the signed agreement."]
];

export default function HowItWorksPage() {
  return <div className="page-shell">
    <PageIntro eyebrow="Customer guide" title={<>How chit funds<br /><em>work.</em></>} description="A plain-language overview of participation, contributions, selection and customer responsibilities. Actual terms are set out in the specific agreement." number="02" />
    <HowItWorksWalkthrough />
    <section className="explainer-list"><div className="explainer-heading"><span className="eyebrow">The steps, in plain text</span><p>Use this reference alongside the interactive walkthrough.</p></div>{steps.map(([number, title, text]) => <article key={number}><span className="explainer-number">{number}</span><div><h2>{title}</h2><p>{text}</p></div></article>)}</section>
    <section className="customer-guide">
      <div className="customer-guide-heading"><span className="eyebrow">Before you participate</span><h2>Review the details<br /><em>that affect you.</em></h2><p>This general checklist does not describe an Ashritha scheme or replace the arrangement documents.</p></div>
      <div className="customer-guide-list">
        <article><BookOpenCheck size={20} /><div><h3>Joining and eligibility</h3><p>Ask whether an approved arrangement is currently available, who may participate, and what steps and conditions apply. This website does not accept enrolments.</p></div></article>
        <article><WalletCards size={20} /><div><h3>Contributions and payment</h3><p>Confirm the contribution schedule, due dates, accepted payment methods, receipts and late-payment terms in official documents. Do not send payments through this website.</p></div></article>
        <article><CircleHelp size={20} /><div><h3>Selection or auction procedure</h3><p>Ask whether the agreement uses an auction or another selection method, how the process is recorded and how any discount is treated. Do not assume one procedure applies to every chit.</p></div></article>
        <article><FileText size={20} /><div><h3>Documents and responsibilities</h3><p>Request the complete agreement and applicable schedules and disclosures. Check document requirements, continuing contributions, security, and other responsibilities in the approved terms before signing.</p></div></article>
      </div>
    </section>
    <Note>This page is general education, not financial or legal advice. Review the complete agreement and approved disclosures before making any decision.</Note>
    <Link className="next-page-link" href="/examples/">Continue to illustrative examples <ArrowRight size={17} /></Link>
  </div>;
}
