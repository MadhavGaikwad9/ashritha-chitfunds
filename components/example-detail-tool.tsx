"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { calculateAlternativeDiscount, calculateGross, calculateNet, formatRupees, type Example } from "@/lib/examples";

export function ExampleDetailTool({ example }: { example: Example }) {
  const gross = calculateGross(example.tickets, example.monthlyContribution);
  const [discount, setDiscount] = useState(example.illustrativeDiscount);
  const [alternative, setAlternative] = useState(false);
  const appliedDiscount = alternative ? calculateAlternativeDiscount(example.illustrativeDiscount) : discount;
  const net = useMemo(() => calculateNet(gross, appliedDiscount), [gross, appliedDiscount]);

  function reset() {
    setDiscount(example.illustrativeDiscount);
    setAlternative(false);
  }

  return (
    <section className="calculator-panel" aria-label={`${example.label} illustrative calculation`}>
      <div className="calculator-top">
        <div><span className="eyebrow">Illustrative ledger</span><h2>Follow the figures</h2></div>
        <button className="reset-button" type="button" onClick={reset}><RotateCcw size={14} /> Reset</button>
      </div>
      <div className="ledger-row"><span>Tickets × monthly contribution</span><strong>{example.tickets} × {formatRupees(example.monthlyContribution)}</strong></div>
      <div className="ledger-row"><span>Gross amount</span><strong>{formatRupees(gross)}</strong></div>
      <div className="ledger-row discount-row">
        <label htmlFor="discount-input">Illustrative discount</label>
        <div className="discount-control"><span>₹</span><input id="discount-input" type="number" min="0" max={gross} step="500" value={discount} onChange={(event) => { setDiscount(Math.min(gross, Math.max(0, Number(event.target.value) || 0))); setAlternative(false); }} /></div>
      </div>
      <button className={`alternative-button${alternative ? " selected" : ""}`} type="button" aria-pressed={alternative} onClick={() => setAlternative(!alternative)}>
        {alternative ? "Using half of original discount" : "See an alternative: half the discount"}
      </button>
      {alternative && <p className="alternative-explanation">Alternative discount applied: {formatRupees(appliedDiscount)}</p>}
      <div className="ledger-total"><span>Net illustration</span><strong>{formatRupees(net)}</strong></div>
      <p className="ledger-footnote">For learning only. Gross amount, net illustration and actual customer payment obligations are distinct. This is not a scheme offer or payout promise.</p>
    </section>
  );
}
