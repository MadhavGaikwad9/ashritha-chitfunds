import type { Metadata } from "next";
import { PageIntro, Note } from "@/components/ui";
import { VisitChecklist } from "@/components/visit-checklist";

export const metadata: Metadata = {
  title: "Customer visit checklist",
  description: "Prepare questions about chit fund agreements, contributions and responsibilities. Checklist selections remain in this browser."
};

export default function VisitChecklistPage() {
  return <div className="page-shell checklist-page">
    <PageIntro eyebrow="Customer resources" title={<>A little preparation.<br /><em>A better conversation.</em></>} description="Select questions to take with you, add your own, then copy or print your list. Your checklist is saved only in this browser." number="07" />
    <VisitChecklist />
    <Note>This tool stores selected question text in this browser only. It does not submit or transmit your information. The questions are prompts, not financial or legal advice.</Note>
  </div>;
}
