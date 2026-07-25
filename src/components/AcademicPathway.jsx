import Reveal from "./Reveal.jsx";
import { PATHWAY } from "../data/content.js";
 
export default function AcademicPathway() {
  return (
    <section className="pathway" id="academics">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">Curriculum</p>
            <h2>One school, one journey — Pre-Primary to Grade 12</h2>
          </div>
          <p>Each stage builds deliberately on the one before it, under the CBSE framework.</p>
        </Reveal>
        <div className="path-track">
          {PATHWAY.map((step) => (
            <Reveal as="div" className="path-step" key={step.title}>
              <div className="dot" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <a href={step.href}>View stage →</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
 