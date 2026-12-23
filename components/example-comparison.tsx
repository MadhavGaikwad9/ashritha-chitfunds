"use client";

import { useSyncExternalStore } from "react";
import { ArrowLeftRight, RotateCcw } from "lucide-react";
import { examples, formatRupees, calculateGross, calculateNet, type Example } from "@/lib/examples";

const defaultIds: [Example["id"], Example["id"]] = ["example-a", "example-b"];
const comparisonEvent = "ashritha-comparison-change";

function isExampleId(value: string | null): value is Example["id"] {
  return examples.some((example) => example.id === value);
}

function getComparisonSnapshot(): string {
  const params = new URLSearchParams(window.location.search);
  const first = params.get("first");
  const second = params.get("second");
  return isExampleId(first) && isExampleId(second) && first !== second
    ? `${first}|${second}`
    : defaultIds.join("|");
}

function subscribeToComparison(listener: () => void): () => void {
  window.addEventListener(comparisonEvent, listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener(comparisonEvent, listener);
    window.removeEventListener("popstate", listener);
  };
}

export function ExampleComparison() {
  const comparison = useSyncExternalStore(subscribeToComparison, getComparisonSnapshot, () => defaultIds.join("|"));
  const ids = comparison.split("|") as [Example["id"], Example["id"]];

  function update(next: [Example["id"], Example["id"]]) {
    const params = new URLSearchParams({ first: next[0], second: next[1] });
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
    window.dispatchEvent(new Event(comparisonEvent));
  }

  const selected = ids.map((id) => examples.find((example) => example.id === id)!) as [Example, Example];
  return (
    <section className="comparison" aria-label="Compare illustrative examples">
      <div className="comparison-controls">
        <label>First example<select value={ids[0]} onChange={(event) => { const next = event.target.value as Example["id"]; if (next !== ids[1]) update([next, ids[1]]); }} aria-label="First example">{examples.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <button className="swap-button" type="button" onClick={() => update([ids[1], ids[0]])} aria-label="Swap examples"><ArrowLeftRight size={17} /></button>
        <label>Second example<select value={ids[1]} onChange={(event) => { const next = event.target.value as Example["id"]; if (next !== ids[0]) update([ids[0], next]); }} aria-label="Second example">{examples.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <button className="reset-button" type="button" onClick={() => update(defaultIds)}><RotateCcw size={14} /> Reset</button>
      </div>
      <div className="comparison-grid">
        {selected.map((example, index) => {
          const gross = calculateGross(example.tickets, example.monthlyContribution);
          return <article className="comparison-card" key={`${index}-${example.id}`}>
            <span className="eyebrow">{index === 0 ? "First" : "Second"} illustration</span>
            <h2>{example.label}</h2>
            <p>{example.summary}</p>
            <dl className="comparison-figures">
              <div><dt>Tickets</dt><dd>{example.tickets}</dd></div>
              <div><dt>Months</dt><dd>{example.months}</dd></div>
              <div><dt>Monthly contribution / ticket</dt><dd>{formatRupees(example.monthlyContribution)}</dd></div>
              <div><dt>Gross amount</dt><dd>{formatRupees(gross)}</dd></div>
              <div><dt>Illustrative discount</dt><dd>{formatRupees(example.illustrativeDiscount)}</dd></div>
              <div className="net-figure"><dt>Net illustration</dt><dd>{formatRupees(calculateNet(gross, example.illustrativeDiscount))}</dd></div>
            </dl>
          </article>;
        })}
      </div>
      <p className="comparison-disclaimer">These fictional figures are for education only. They are not available schemes, offers or guaranteed payouts; actual obligations depend on the applicable agreement.</p>
    </section>
  );
}
