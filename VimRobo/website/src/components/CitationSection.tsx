import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { research } from "../data/research";

export default function CitationSection() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    if (!research.bibtex) return;
    try {
      await navigator.clipboard.writeText(research.bibtex);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { /* Clipboard can be unavailable; the text stays selectable. */ }
  };
  return <section className="citation-section section" id="citation" aria-labelledby="citation-title">
    <div className="kicker" id="citation-title" data-reveal><i/>Citation</div>
    <div className="citation" data-reveal>
      <div className="citation-head">
        <span>BIBTEX</span>
        <button className="citation-copy" onClick={copy} disabled={!research.bibtex} aria-label="Copy BibTeX">
          {copied ? <Check size={14} aria-hidden="true"/> : <Copy size={14} aria-hidden="true"/>}{copied ? "Copied" : "Copy"}
        </button>
      </div>
      {research.bibtex
        ? <pre><code>{research.bibtex}</code></pre>
        : <p className="citation-empty">The citation will be posted here together with the paper.</p>}
    </div>
  </section>;
}
