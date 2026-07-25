import Reveal from "./Reveal.jsx";
import { AWARDS } from "../data/content.js";
 
export default function Awards() {
  return (
    <section id="awards">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Recognition</p>
            <h2>Awards that reflect our standards</h2>
          </div>
          <p>Independent bodies have consistently ranked TKS among Pune's best CBSE schools.</p>
        </Reveal>
        <div className="awards-grid">
          {AWARDS.map((a) => (
            <Reveal as="div" className="award-card" key={a.title}>
              <span className="award-badge">{a.badge}</span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
 