import Reveal from "./Reveal.jsx";
import GarlandDivider from "./GarlandDivider.jsx";
import { HERO } from "../data/content.js";
 
export default function Hero() {
  const [line1, line2, line3] = HERO.headline;
 
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <Reveal>
          <p className="eyebrow">{HERO.eyebrow}</p>
          <h1>
            {line1}<br />
            {line2}<em>{HERO.emphasis}</em>,<br />
            {line3}
          </h1>
          <p className="hero-sub">{HERO.sub}</p>
          <div className="hero-cta">
            <a href={HERO.primaryCta.href} className="btn btn-primary">{HERO.primaryCta.label}</a>
            <a href={HERO.secondaryCta.href} className="btn btn-ghost">{HERO.secondaryCta.label}</a>
          </div>
          <div className="hero-stats">
            {HERO.stats.map((s) => (
              <div className="hero-stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal
          className="hero-visual"
          role="img"
          aria-label="Students learning together at The Kalyani School campus"
        />
      </div>
      <GarlandDivider />
    </section>
  );
}
 