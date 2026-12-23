import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CircleAlert, ClipboardList, UsersRound } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";

export const metadata: Metadata = {
  title: "Customer support",
  description: "Customer support information, existing-member guidance and complaint disclosure status for Ashritha Chit Funds."
};

const supportTopics = [
  { icon: BookOpen, title: "General information", text: "Explore educational information and commonly used terminology.", href: "/questions/", link: "Browse questions" },
  { icon: UsersRound, title: "Existing-member assistance", text: "For an existing arrangement, refer to your official documents and the verified assistance channels provided by the company.", href: "/disclosures/", link: "Read disclosures" },
  { icon: CircleAlert, title: "Complaints and grievances", text: "Check approved company disclosures for the official complaint process and verified grievance contacts before publication.", href: "/disclosures/", link: "View disclosure status" },
  { icon: ClipboardList, title: "Prepare for a conversation", text: "Choose questions you would like to ask and keep them in a checklist on this device.", href: "/visit-checklist/", link: "Open visit checklist" }
];

export default function SupportPage() {
  return <div className="page-shell">
    <PageIntro eyebrow="Customer support" title={<>Customer support<br /><em>information.</em></>} description="Find guidance for general questions, existing members and complaints. Verified contact and grievance details must be confirmed before publication." number="06" />
    <section className="support-topic-list">{supportTopics.map(({ icon: Icon, title, text, href, link }) => <article key={title}><span className="support-topic-icon"><Icon size={20} /></span><div><h2>{title}</h2><p>{text}</p></div><Link href={href}>{link}<ArrowUpRight size={15} /></Link></article>)}</section>
    <section className="support-no-contact"><span className="eyebrow">Contact and grievance channels</span><p>Official phone numbers, email addresses, office locations and complaint contacts have not been provided. They cannot be verified or published here. This informational page does not accept enquiries or personal information.</p><Link className="text-link" href="/branches/">Review sample directory entries <ArrowUpRight size={15} /></Link></section>
    <Note>For urgent or arrangement-specific matters, consult your agreement and approved company information. Official assistance and complaint details must be verified before publication.</Note>
  </div>;
}
