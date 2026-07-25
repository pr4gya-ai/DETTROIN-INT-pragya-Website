import { ADMISSIONS_CTA } from "../data/content.js";
 
export default function AdmissionsCTA() {
  return (
    <section className="cta-band" id="admissions">
      <div className="wrap">
        <h2>{ADMISSIONS_CTA.title}</h2>
        <p>{ADMISSIONS_CTA.text}</p>
        <div className="hero-cta">
          <a href={ADMISSIONS_CTA.primaryCta.href} className="btn btn-ink">{ADMISSIONS_CTA.primaryCta.label}</a>
          <a href={ADMISSIONS_CTA.secondaryCta.href} className="btn btn-ghost">{ADMISSIONS_CTA.secondaryCta.label}</a>
        </div>
      </div>
    </section>
  );
}
 