import type { Metadata } from "next";
import { PageIntro, Note } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information about device-only checklist storage and the frontend-only Ashritha Chit Funds website."
};

export default function PrivacyPage() {
  return <div className="page-shell legal-page">
    <PageIntro eyebrow="Customer resources" title={<>Your privacy,<br /><em>by design.</em></>} description="This website is designed as a static, frontend-only information experience." number="09" />
    <div className="draft-banner"><span className="privacy-indicator" aria-hidden="true" /><div><strong>Draft — requires approval</strong><p>This privacy text must be reviewed and approved before publication.</p></div></div>
    <section className="legal-section"><span className="eyebrow">Device-only interactions</span><h2>Your checklist stays here.</h2><p>The visit checklist may save the question text you choose in your browser&apos;s local storage so it remains available on this device. You can remove individual questions or clear the full selection from the checklist page.</p><p>Checklist information is not sent to this website&apos;s server by the checklist feature.</p></section>
    <section className="legal-section"><span className="eyebrow">No collection or tracking</span><h2>No forms. No analytics.</h2><p>This project does not include contact submission forms, customer accounts, document uploads, tracking or analytics. Do not enter personal or financial information into this website.</p><p>Browser, hosting or network providers may process technical information under their own practices. Those practices must be verified with the selected hosting provider before publication.</p></section>
    <Note>Legal and policy wording is draft copy. Confirm actual hosting configuration and applicable privacy requirements before publication.</Note>
  </div>;
}
