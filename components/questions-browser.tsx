"use client";

import { useMemo, useState } from "react";
import { BookmarkPlus, Check, Search } from "lucide-react";
import Link from "next/link";
import { faqCategories, faqs, glossary, type FAQCategory } from "@/lib/content";
import { addChecklistQuestion } from "@/lib/checklist-storage";

export function QuestionsBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FAQCategory | "All questions">("All questions");
  const [added, setAdded] = useState<string[]>([]);
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const filtered = useMemo(() => faqs.filter((faq) => (category === "All questions" || faq.category === category) && `${faq.question} ${faq.answer} ${faq.category}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const definitions = glossary.filter((item) => `${item.term} ${item.definition}`.toLowerCase().includes(glossaryQuery.toLowerCase()));

  function add(question: string) {
    addChecklistQuestion(question);
    setAdded((items) => items.includes(question) ? items : [...items, question]);
  }

  return <div className="knowledge-layout">
    <section className="faq-browser">
      <div className="search-field"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a question or topic" aria-label="Search frequently asked questions" /></div>
      <div className="category-list" aria-label="FAQ categories">
        {["All questions", ...faqCategories].map((item) => <button key={item} type="button" className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => setCategory(item as FAQCategory | "All questions")}>{item}</button>)}
      </div>
      <div className="faq-list">
        {filtered.map((faq) => <details className="faq-item" key={faq.id}>
          <summary><span><small>{faq.category}</small>{faq.question}</span><span className="faq-plus" aria-hidden="true">+</span></summary>
          <div className="faq-answer"><p>{faq.answer}</p>{faq.relatedLink && <Link className="faq-related-link" href={faq.relatedLink.href}>{faq.relatedLink.label}</Link>}<button className={`save-question${added.includes(faq.question) ? " saved" : ""}`} type="button" onClick={() => add(faq.question)}>{added.includes(faq.question) ? <Check size={15} /> : <BookmarkPlus size={15} />}{added.includes(faq.question) ? "Added to visit checklist" : "Add to visit checklist"}</button></div>
        </details>)}
        {filtered.length === 0 && <div className="empty-state"><span className="eyebrow">No matches found</span><p>Try a different search or select another category.</p><button className="text-button" type="button" onClick={() => { setQuery(""); setCategory("All questions"); }}>Clear search and filters</button></div>}
      </div>
    </section>
    <aside className="glossary-panel">
      <span className="eyebrow">A quick reference</span><h2>Terms, plainly said.</h2><p>Words you may encounter while reading an agreement.</p>
      <div className="search-field glossary-search"><Search size={16} /><input type="search" value={glossaryQuery} onChange={(event) => setGlossaryQuery(event.target.value)} placeholder="Find a term" aria-label="Search glossary terms" /></div>
      <dl className="glossary-list">{definitions.map((item) => <div key={item.term}><dt>{item.term}</dt><dd>{item.definition}</dd></div>)}</dl>
      {definitions.length === 0 && <p className="muted-copy">No terms match that search.</p>}
    </aside>
  </div>;
}
