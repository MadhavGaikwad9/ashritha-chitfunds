import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro, Note } from "@/components/ui";
import { BranchDirectory } from "@/components/branch-directory";

export const metadata: Metadata = {
  title: "Branch directory",
  description: "Search fictional sample branch directory entries. No real Ashritha Chit Funds branch locations have been supplied."
};

export default function BranchesPage() {
  return <div className="page-shell">
    <PageIntro eyebrow="Find assistance" title={<>A directory for<br /><em>your next step.</em></>} description="Search sample areas to see how branch information is presented. Entries are fictional placeholders only." number="05" />
    <BranchDirectory />
    <Note>The entries above are fictional samples. No real branch address, phone number or map location is provided or implied.</Note>
    <Link className="next-page-link" href="/support/">Visit customer support <ArrowRight size={17} /></Link>
  </div>;
}
