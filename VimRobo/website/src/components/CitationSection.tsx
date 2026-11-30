import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { research } from "../data/research";

export default function CitationSection() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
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
        <button className="citation-copy" onClick={copy} aria-label="Copy BibTeX">
          {copied ? <Check size={14} aria-hidden="true"/> : <Copy size={14} aria-hidden="true"/>}{copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre><code>{research.bibtex}</code></pre>
    </div>
  </section>;
}
