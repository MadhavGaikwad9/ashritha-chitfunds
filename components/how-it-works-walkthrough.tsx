import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";

const steps = [
  { title: "A group agrees to participate", text: "A chit arrangement brings together subscribers who agree to a defined number of tickets, contribution schedule and term." },
  { title: "Each subscriber contributes", text: "Subscribers make contributions according to the schedule and terms set out in the governing agreement." },
  { title: "A subscriber is selected", text: "The selection takes place using the method and safeguards described in the specific agreement and applicable requirements." },
  { title: "The gross amount is considered", text: "Gross amount is the total before any illustrative discount. It is not automatically the amount a subscriber receives." },
  { title: "Discount and net amount are explained", text: "Any discount and resulting distribution depend on the agreement. An example net amount is a calculation, not a promise or quote." },
  { title: "Obligations continue as agreed", text: "Selection does not by itself end a subscriber's obligations. Review the agreement for remaining contributions and other responsibilities." }
];

const formatStep = (step: number) => String(step).padStart(2, "0");

export function HowItWorksWalkthrough() {
  return (
    <section className="walkthrough" aria-label="Interactive chit fund walkthrough">
      {steps.map((step, stepIndex) => {
        const stepId = `walkthrough-step-${stepIndex + 1}`;

        return (
          <article
            key={step.title}
            id={stepId}
            className="walkthrough-step"
            tabIndex={-1}
            aria-labelledby={`${stepId}-title`}
          >
            <div className="walkthrough-index">
              <span className="eyebrow">A simple walkthrough</span>
              <div className="step-count"><strong>{formatStep(stepIndex + 1)}</strong><span> / {formatStep(steps.length)}</span></div>
              <nav className="step-track" aria-label="Walkthrough steps">
                {steps.map((item, index) => (
                  <a
                    key={item.title}
                    href={`#walkthrough-step-${index + 1}`}
                    aria-label={`Go to step ${index + 1}: ${item.title}`}
                    aria-current={index === stepIndex ? "step" : undefined}
                  >
                    {formatStep(index + 1)}
                  </a>
                ))}
              </nav>
            </div>
            <div className="walkthrough-body" aria-live="polite">
              <span className="eyebrow">Step {stepIndex + 1}</span>
              <h2 id={`${stepId}-title`}>{step.title}</h2>
              <p>{step.text}</p>
              <div className="walkthrough-actions">
                {stepIndex === 0 ? (
                  <button type="button" className="icon-button" disabled aria-label="Previous step"><ArrowLeft size={17} /></button>
                ) : (
                  <a className="icon-button" href={`#walkthrough-step-${stepIndex}`} aria-label="Previous step"><ArrowLeft size={17} /></a>
                )}
                {stepIndex === steps.length - 1 ? (
                  <button type="button" className="icon-button" disabled aria-label="Next step"><ArrowRight size={17} /></button>
                ) : (
                  <a className="icon-button" href={`#walkthrough-step-${stepIndex + 2}`} aria-label="Next step"><ArrowRight size={17} /></a>
                )}
                <a className="reset-button" href="#walkthrough-step-1"><RotateCcw size={14} /> Start again</a>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
