import Reveal from "./Reveal.jsx";
import { TESTIMONIAL, NEWSLETTER } from "../data/content.js";
 
export default function TestimonialNewsletter() {
  return (
    <section className="split">
      <div className="wrap split-grid">
        <Reveal>
          <p className="eyebrow">Parent Voices</p>
          <p className="quote">"{TESTIMONIAL.quote}"</p>
          <p className="quote-by">— {TESTIMONIAL.by}</p>
        </Reveal>
        <Reveal as="div" className="news-card">
          <h3>{NEWSLETTER.title}</h3>
          <p>{NEWSLETTER.text}</p>
          <a href={NEWSLETTER.cta.href} className="btn btn-ink">{NEWSLETTER.cta.label}</a>
        </Reveal>
      </div>
    </section>
  );
}
 