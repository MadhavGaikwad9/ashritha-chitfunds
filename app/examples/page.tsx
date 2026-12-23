import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";
import { ExampleComparison } from "@/components/example-comparison";
import { examples, formatRupees, calculateGross, calculateNet } from "@/lib/examples";

export const metadata: Metadata = {
  title: "Illustrative examples",
  description: "Compare fictional chit fund calculations. These educational examples are not current schemes, offers or payout promises."
};

export default function ExamplesPage() {
  return <div className="page-shell">
    <PageIntro eyebrow="Customer education" title={<>Illustrative examples,<br /><em>not current plans.</em></>} description="Three fictional calculations show how ticket count, monthly contribution and illustrative discount relate. No approved current scheme details were supplied for publication." number="03" />
    <div className="example-catalog">{examples.map((example, index) => {
      const gross = calculateGross(example.tickets, example.monthlyContribution);
      return <Link className="example-row" href={`/examples/${example.id}/`} key={example.id}><span className="example-index">0{index + 1}</span><div className="example-name"><h2>{example.label}</h2><p>{example.summary}</p></div><div className="example-mini-figures"><span><small>Gross</small>{formatRupees(gross)}</span><span><small>Net illustration</small>{formatRupees(calculateNet(gross, example.illustrativeDiscount))}</span></div><ArrowUpRight className="example-link-arrow" size={18} /></Link>;
    })}</div>
    <section className="comparison-section"><div className="section-heading"><div><span className="eyebrow">Compare side by side</span><h2>Choose two illustrations.</h2><p>Change your selection, swap sides or use reset to return to the starting pair. Your choices are reflected in the page URL.</p></div></div><ExampleComparison /></section>
    <Note>All amounts and terms are made up for education. Gross amount, net illustration and actual customer payment obligations are distinct. These figures are not a payout quote, financial advice or a guarantee.</Note>
  </div>;
}
