"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

const steps = [
  { title: "A group agrees to participate", text: "A chit arrangement brings together subscribers who agree to a defined number of tickets, contribution schedule and term." },
  { title: "Each subscriber contributes", text: "Subscribers make contributions according to the schedule and terms set out in the governing agreement." },
  { title: "A subscriber is selected", text: "The selection takes place using the method and safeguards described in the specific agreement and applicable requirements." },
  { title: "The gross amount is considered", text: "Gross amount is the total before any illustrative discount. It is not automatically the amount a subscriber receives." },
  { title: "Discount and net amount are explained", text: "Any discount and resulting distribution depend on the agreement. An example net amount is a calculation, not a promise or quote." },
  { title: "Obligations continue as agreed", text: "Selection does not by itself end a subscriber's obligations. Review the agreement for remaining contributions and other responsibilities." }
];

export function HowItWorksWalkthrough() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section className="walkthrough" aria-label="Interactive chit fund walkthrough">
      <div className="walkthrough-index">
        <span className="eyebrow">A simple walkthrough</span>
        <div className="step-count"><strong>0{active + 1}</strong><span> / 0{steps.length}</span></div>
        <div className="step-track" aria-hidden="true">{steps.map((item, index) => <span key={item.title} className={index <= active ? "is-active" : ""} />)}</div>
      </div>
      <div className="walkthrough-body" aria-live="polite">
        <span className="eyebrow">Step {active + 1}</span>
        <h2>{step.title}</h2>
        <p>{step.text}</p>
        <div className="walkthrough-actions">
          <button type="button" className="icon-button" onClick={() => setActive((current) => Math.max(0, current - 1))} disabled={active === 0} aria-label="Previous step"><ArrowLeft size={17} /></button>
          <button type="button" className="icon-button" onClick={() => setActive((current) => Math.min(steps.length - 1, current + 1))} disabled={active === steps.length - 1} aria-label="Next step"><ArrowRight size={17} /></button>
          <button type="button" className="reset-button" onClick={() => setActive(0)}><RotateCcw size={14} /> Start again</button>
        </div>
      </div>
    </section>
  );
}
