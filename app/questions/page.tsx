import type { Metadata } from "next";
import { PageIntro } from "@/components/ui";
import { QuestionsBrowser } from "@/components/questions-browser";

export const metadata: Metadata = {
  title: "Questions and knowledge centre",
  description: "Search chit fund FAQs and plain-language definitions on contributions, selection, documents and customer responsibilities."
};

export default function QuestionsPage() {
  return <div className="page-shell">
    <PageIntro eyebrow="Questions & knowledge" title={<>Understand the terms.<br /><em>Ask with confidence.</em></>} description="Search common questions, explore the glossary and save useful prompts for a future conversation." number="04" />
    <QuestionsBrowser />
  </div>;
}
