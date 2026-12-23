"use client";

import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { branchSamples } from "@/lib/content";

export function BranchDirectory() {
  const [query, setQuery] = useState("");
  const branches = useMemo(() => branchSamples.filter((branch) => `${branch.name} ${branch.area}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <section className="branch-directory">
    <div className="search-field branch-search"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by sample area" aria-label="Search branches by area" /></div>
    <p className="sample-warning">Sample directory only. These entries are fictional and are not real branches or locations.</p>
    {branches.length ? <div className="branch-grid">{branches.map((branch, index) => <article className="branch-card" key={branch.name}>
      <div className="branch-symbol"><MapPin size={19} /></div><span className="eyebrow">Sample {String(index + 1).padStart(2, "0")}</span><h2>{branch.name}</h2><p className="branch-area">{branch.area} <span>· fictional</span></p><p>{branch.note}</p>
    </article>)}</div> : <div className="empty-state branch-empty"><span className="eyebrow">No sample areas match</span><p>Try another area name or clear the search.</p><button className="text-button" type="button" onClick={() => setQuery("")}>Clear search</button></div>}
  </section>;
}
