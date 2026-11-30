import { ArrowUpRight, FileText, Github, Smile } from "lucide-react";
import { research } from "../data/research";

const links = [
  { label: "Hugging Face", url: research.links.huggingface, Icon: Smile },
  { label: "arXiv", url: research.links.paper, Icon: FileText },
  { label: "GitHub", url: research.links.code, Icon: Github },
];

export default function ResearchLinks() {
  return <div className="header-resources" role="group" aria-label="Research resources">
    {links.map(({ label, url, Icon }) => (
      <a className="header-resource" key={label} href={url} target="_blank" rel="noreferrer">
        <Icon size={16} aria-hidden="true" />
        <span>{label}</span>
        <ArrowUpRight className="resource-arrow" size={13} aria-hidden="true" />
      </a>
    ))}
  </div>;
}
