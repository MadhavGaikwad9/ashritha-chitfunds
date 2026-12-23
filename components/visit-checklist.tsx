"use client";

import { useEffect, useState } from "react";
import { Check, Clipboard, Printer, RotateCcw, Trash2 } from "lucide-react";
import { checklistQuestions } from "@/lib/content";
import { readChecklist, saveChecklist, subscribeChecklist } from "@/lib/checklist-storage";

export function VisitChecklist() {
  const [selected, setSelected] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [customQuestion, setCustomQuestion] = useState("");

  useEffect(() => {
    const sync = () => setSelected(readChecklist());
    sync();
    return subscribeChecklist(sync);
  }, []);

  function toggle(question: string) {
    const next = selected.includes(question) ? selected.filter((item) => item !== question) : [...selected, question];
    setSelected(next);
    saveChecklist(next);
  }

  function addCustom(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = customQuestion.trim();
    if (question && !selected.includes(question)) {
      const next = [...selected, question];
      setSelected(next);
      saveChecklist(next);
    }
    setCustomQuestion("");
  }

  async function copyQuestions() {
    try {
      await navigator.clipboard.writeText(selected.map((question, index) => `${index + 1}. ${question}`).join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Clipboard access failed; opening the manual copy prompt.", error);
      setCopied(false);
      window.prompt("Copy your selected questions:", selected.map((question, index) => `${index + 1}. ${question}`).join("\n"));
    }
  }

  return <div className="checklist-layout">
    <section className="checklist-picker">
      <span className="eyebrow">Questions to consider</span><h2>Choose what matters to you.</h2><p>Select useful prompts, or add questions from the FAQ page.</p>
      <div className="checklist-options">{checklistQuestions.map((question) => <label key={question} className={selected.includes(question) ? "checked" : ""}><input type="checkbox" checked={selected.includes(question)} onChange={() => toggle(question)} /><span className="custom-check" aria-hidden="true">{selected.includes(question) && <Check size={13} />}</span><span>{question}</span></label>)}</div>
      <form className="custom-question-form" onSubmit={addCustom}><label htmlFor="custom-question">Add your own question</label><div><input id="custom-question" value={customQuestion} onChange={(event) => setCustomQuestion(event.target.value)} placeholder="Write a question to ask" /><button className="button button-small" type="submit" disabled={!customQuestion.trim()}>Add</button></div></form>
    </section>
    <aside className="selected-list">
      <div className="selected-list-heading"><span className="eyebrow">Your visit checklist</span><span className="selection-count">{selected.length} selected</span></div>
      {selected.length ? <ol>{selected.map((question) => <li key={question}><span>{question}</span><button type="button" aria-label={`Remove: ${question}`} onClick={() => toggle(question)}><Trash2 size={15} /></button></li>)}</ol> : <div className="checklist-empty"><span className="empty-number">—</span><p>Your selected questions will appear here. Your choices stay in this browser.</p></div>}
      <div className="checklist-actions"><button type="button" onClick={copyQuestions} disabled={!selected.length}><Clipboard size={15} />{copied ? "Copied" : "Copy questions"}</button><button type="button" onClick={() => window.print()} disabled={!selected.length}><Printer size={15} />Print</button><button type="button" onClick={() => { setSelected([]); saveChecklist([]); }} disabled={!selected.length}><RotateCcw size={15} />Clear</button></div>
    </aside>
  </div>;
}
