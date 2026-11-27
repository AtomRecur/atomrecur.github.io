import { lazy, Suspense, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { research } from "./data/research";
import HeroSandbox from "./components/HeroSandbox";
import ResearchLinks from "./components/ResearchLinks";
import CitationSection from "./components/CitationSection";
import TeaserFilm from "./components/TeaserFilm";
import ParticleField from "./components/ParticleField";
import { useRevealOnScroll, useVisibility } from "./hooks";
const ResearchCases = lazy(() => import("./components/ResearchShowcase"));

function DeferredCases() {
  const { ref, everVisible } = useVisibility<HTMLDivElement>("-64px 0px");
  useEffect(() => {
    if (window.location.hash === "#cases") ref.current?.scrollIntoView({ behavior: "instant" });
  }, [ref]);
  return <div id="cases" ref={ref}>
    <Suspense fallback={<div className="cases-placeholder" aria-label="Loading recorded searches"/>}>
      {everVisible ? <ResearchCases/> : <div className="cases-placeholder"/>}
    </Suspense>
  </div>;
}

const footerLinks = [
  { label: "Paper", url: research.links.paper },
  { label: "Hugging Face", url: research.links.huggingface },
  { label: "GitHub", url: research.links.code },
];

export default function App() {
  useRevealOnScroll();
  return (
    <>
      <a className="skip-link" href="#cases">
        Skip to the research cases
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="wordmark" href="#top" aria-label="VimRobo home">
            <strong className="brand-name">VimRobo</strong>
          </a>
          <nav className="site-navigation" aria-label="Main navigation">
            <ResearchLinks />
          </nav>
        </div>
      </header>
      <main id="top">
        <HeroSandbox />
        <TeaserFilm />
        <DeferredCases />
        <CitationSection />
      </main>
      <footer className="site-footer">
        <div className="section">
          <div className="site-footer-inner">
            <div className="footer-brand">
              <a className="wordmark" href="#top" aria-label="Back to top"><strong className="brand-name">VimRobo</strong></a>
              <p>Experience, search, verification, answer. Spatio-temporal reasoning over embodied memory.</p>
            </div>
            <div className="footer-column">
              <h4>Explore</h4>
              <ul>
                <li><a href="#explorer">Layered memory</a></li>
                <li><a href="#film">Overview</a></li>
                <li><a href="#cases">Recorded searches</a></li>
                <li><a href="#citation">Citation</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                {footerLinks.map(({ label, url }) => <li key={label}>{url
                  ? <a href={url} target="_blank" rel="noreferrer">{label}<ArrowUpRight size={13} aria-hidden="true"/></a>
                  : <span>{label} · soon</span>}</li>)}
              </ul>
            </div>
          </div>
          <div className="footer-base">
            <span>Environment imagery and LiDAR measurements from the CODa dataset.</span>
            <span>Wordmark set in Exo 2 (<a href="./licenses/Exo2-OFL.txt">SIL Open Font License</a>).</span>
          </div>
        </div>
      </footer>
      {/* After main so the field paints above the hero wall (both sit at z-index -1). */}
      <ParticleField />
    </>
  );
}
