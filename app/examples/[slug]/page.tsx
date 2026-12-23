import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";
import { ExampleDetailTool } from "@/components/example-detail-tool";
import { examples, formatRupees, calculateGross } from "@/lib/examples";

export function generateStaticParams() {
  return examples.map((example) => ({ slug: example.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const example = examples.find((item) => item.id === slug);
  return {
    title: example ? `${example.label} — illustrative example` : "Example not found",
    description: example
      ? `${example.label}: a fictional chit fund calculation for education only, not an available scheme or payout promise.`
      : "This illustrative example could not be found."
  };
}

export default async function ExampleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const example = examples.find((item) => item.id === slug);
  if (!example) notFound();
  const gross = calculateGross(example.tickets, example.monthlyContribution);

  return <div className="page-shell">
    <Link className="back-link" href="/examples/"><ArrowLeft size={15} /> All examples</Link>
    <PageIntro eyebrow="Fictional educational illustration" title={<>{example.label}<br /><em>in detail.</em></>} description={example.summary} number="03" />
    <div className="example-detail-grid">
      <section className="example-assumptions"><span className="eyebrow">Starting assumptions</span><dl className="assumption-list"><div><dt>Tickets</dt><dd>{example.tickets}</dd></div><div><dt>Months</dt><dd>{example.months}</dd></div><div><dt>Monthly contribution per ticket</dt><dd>{formatRupees(example.monthlyContribution)}</dd></div><div><dt>Gross amount · tickets × contribution</dt><dd>{formatRupees(gross)}</dd></div></dl><p>Change the illustrative discount to see the arithmetic update. Use the alternative control to compare a discount set at half of the value shown.</p></section>
      <ExampleDetailTool example={example} />
    </div>
    <Note>Gross amount and net illustration are calculations only. They are not actual customer payment obligations, scheme terms or promised payouts. Review an actual arrangement&apos;s agreement and disclosures.</Note>
  </div>;
}
