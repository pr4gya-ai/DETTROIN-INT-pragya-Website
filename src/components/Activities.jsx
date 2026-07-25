import Reveal from "./Reveal.jsx";
import { ACTIVITIES } from "../data/content.js";
 
export default function Activities() {
  return (
    <section id="activities" style={{ background: "var(--white)" }}>
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">On Campus</p>
            <h2>Recent activities</h2>
          </div>
          <p>A glimpse into the celebrations, ceremonies, and events that fill our calendar.</p>
        </Reveal>
        <div className="activities-grid">
          {ACTIVITIES.map((act) => (
            <Reveal as="a" href={act.href} className="activity-card" key={act.title}>
              <div className="activity-thumb"><span>{act.icon}</span></div>
              <div className="activity-body">
                <p className="eyebrow">{act.year}</p>
                <h3>{act.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
 