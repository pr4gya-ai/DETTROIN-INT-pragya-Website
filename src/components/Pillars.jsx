import Reveal from "./Reveal.jsx";
import { PILLARS } from "../data/content.js";
 
export default function Pillars() {
  return (
    <section id="about">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Life at TKS</p>
            <h2>A campus built around four commitments</h2>
          </div>
          <p>Everything on our campus — from classrooms to bus routes — is shaped around these four pillars.</p>
        </Reveal>
        <div className="pillars-grid">
          {PILLARS.map((p) => (
            <Reveal as="div" className="pillar-card" key={p.title}>
              <div className="pillar-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <a href={p.href}>Read more →</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
 