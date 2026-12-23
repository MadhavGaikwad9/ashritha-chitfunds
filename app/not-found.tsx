import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <section className="not-found"><span className="eyebrow">404 — Page not found</span><h1>This page took<br /><em>a different turn.</em></h1><p>The address may be outdated, or the page may have moved.</p><Link className="button" href="/"><ArrowLeft size={16} /> Return home</Link></section>;
}
