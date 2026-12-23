import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, CircleHelp, Compass, FileText, ShieldCheck } from "lucide-react";
import { ButtonLink, Note, SectionHeading } from "@/components/ui";
import { examples, formatRupees, calculateGross, calculateNet } from "@/lib/examples";
import { faqs } from "@/lib/content";

const featured = examples[0];
const gross = calculateGross(featured.tickets, featured.monthlyContribution);

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow"><span className="eyebrow-line" /> A part of Ashritha Group</span>
          <h1>Chit fund information,<br /><em>clearly explained.</em></h1>
          <p>Ashritha Chit Funds, part of Ashritha Group, provides corporate information and practical resources to help you understand chit fund terminology, calculations and customer responsibilities.</p>
          <div className="hero-actions"><ButtonLink href="/how-it-works/">How chit funds work</ButtonLink><Link className="quiet-link" href="/questions/">Browse customer questions <ArrowRight size={16} /></Link></div>
          <span className="hero-footnote">Understand the terms. Review the agreement. Ask questions.</span>
        </div>
        <div className="hero-art">
          <div className="hero-action-cards" aria-label="Explore customer information">
            <Link className="hero-action-card" href="/how-it-works/">
              <span className="hero-card-icon"><Compass size={20} aria-hidden="true" /></span>
              <span><strong>Understand the process</strong><small>Learn the key steps and responsibilities.</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="hero-action-card" href="/examples/">
              <span className="hero-card-icon"><span aria-hidden="true">₹</span></span>
              <span><strong>Explore example calculations</strong><small>See how illustrative figures are worked out.</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <Link className="hero-action-card" href="/questions/">
              <span className="hero-card-icon"><CircleHelp size={20} aria-hidden="true" /></span>
              <span><strong>Prepare your questions</strong><small>Find answers before speaking with a representative.</small></span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="hero-meta"><span>Corporate information</span><span>Educational examples</span><span>Customer guidance</span><span className="meta-arrow"><ArrowDownRight size={18} /></span></div>
    </section>

    <section className="home-intro section-wrap">
      <div className="intro-label"><span className="eyebrow">01 — Our perspective</span><span className="vertical-rule" /></div>
      <div className="home-intro-copy"><h2>Information about chit funds, <em>before a decision.</em></h2><p>This website introduces how chit arrangements are described, explains illustrative calculations and helps you prepare questions about terms, contributions, selection and continuing obligations. Details of any actual arrangement must come from its approved documents.</p><Link className="text-link" href="/about/">About Ashritha Chit Funds <ArrowUpRight size={15} /></Link></div>
      <div className="intro-stamp"><span>READ</span><strong>01</strong><span>ASK<br />UNDERSTAND</span></div>
    </section>

    <section className="basics-section">
      <div className="section-wrap">
        <SectionHeading eyebrow="02 — Customer information" title="Start with the fundamentals." text="Understand the language used in chit arrangements, what the calculations mean and where to find customer guidance." href="/how-it-works/" linkLabel="How chit funds work" />
        <div className="learning-grid">
          <Link className="learning-item" href="/how-it-works/"><span className="learning-number">01</span><Compass size={21} /><h3>Understand the process</h3><p>Learn about subscribers, contributions, selection and continuing responsibilities.</p><span className="learning-arrow"><ArrowUpRight size={17} /></span></Link>
          <Link className="learning-item" href="/examples/"><span className="learning-number">02</span><span className="rupee-mark">₹</span><h3>Review illustrations</h3><p>Follow the arithmetic in fictional examples, separate from actual schemes.</p><span className="learning-arrow"><ArrowUpRight size={17} /></span></Link>
          <Link className="learning-item" href="/questions/"><span className="learning-number">03</span><CircleHelp size={21} /><h3>Prepare your questions</h3><p>Search customer FAQs and save useful questions for your visit checklist.</p><span className="learning-arrow"><ArrowUpRight size={17} /></span></Link>
        </div>
      </div>
    </section>

    <section className="featured-example section-wrap">
      <div className="featured-intro"><span className="eyebrow">03 — Fictional calculation example</span><h2>See what the<br /><em>figures mean.</em></h2><p>This worked example shows how the stated ticket count and monthly contribution produce a gross illustration, then applies a fictional discount. It is not an available chit plan.</p><ButtonLink href="/examples/example-a/" secondary>View calculation details</ButtonLink></div>
      <div className="featured-ledger">
        <div className="ledger-heading"><span>Example A</span><span>Illustrative only</span></div>
        <div className="ledger-row"><span>Tickets × monthly contribution</span><strong>{featured.tickets} × {formatRupees(featured.monthlyContribution)}</strong></div>
        <div className="ledger-row"><span>Gross amount</span><strong>{formatRupees(gross)}</strong></div>
        <div className="ledger-row"><span>Illustrative discount</span><strong>− {formatRupees(featured.illustrativeDiscount)}</strong></div>
        <div className="ledger-total"><span>Net illustration</span><strong>{formatRupees(calculateNet(gross, featured.illustrativeDiscount))}</strong></div>
        <span className="ledger-caption">A calculation is not a commitment.</span>
      </div>
    </section>

    <section className="principles-band">
      <div className="principles-inner"><span className="eyebrow">A useful customer review</span><h2>Understand each term<br /><em>before proceeding.</em></h2><div className="principle-points"><div><FileText size={19} /><p>Read the agreement,<br />schedules and disclosures.</p></div><div><CircleHelp size={19} /><p>Ask how contributions<br />and selection are handled.</p></div><div><ShieldCheck size={19} /><p>Confirm what obligations<br />continue after selection.</p></div></div></div>
    </section>

    <section className="home-faq section-wrap">
      <SectionHeading eyebrow="04 — Customer questions" title="Common questions, clear answers." text="Find general information on contributions, selection procedures, documents and customer responsibilities." href="/questions/" linkLabel="Browse all customer questions" />
      <div className="home-faq-list">{faqs.slice(0, 3).map((faq, index) => <details key={faq.id}><summary><span className="faq-index">0{index + 1}</span><span>{faq.question}</span><span className="faq-plus">+</span></summary><p>{faq.answer}</p></details>)}</div>
    </section>

    <section className="home-support">
      <div><span className="eyebrow">Customer assistance</span><h2>Know what to ask.<br /><em>Know what to review.</em></h2><p>Use the customer guide, check the approved documents for an actual arrangement and prepare your questions before speaking with a verified company representative.</p></div>
      <div className="support-shortcuts"><Link href="/support/"><span>Customer support information</span><ArrowUpRight size={18} /></Link><Link href="/branches/"><span>Branch directory <small>Fictional samples only</small></span><ArrowUpRight size={18} /></Link><Link href="/visit-checklist/"><span>Build a visit checklist</span><ArrowUpRight size={18} /></Link></div>
    </section>

    <div className="home-disclaimer"><Note>All examples are fictional educational illustrations. No information on this website represents an available scheme, guaranteed payout or financial advice.</Note></div>
  </>;
}
