import { TRUST_STRIP } from "../data/content.js";
 
export default function TrustStrip() {
  return (
    <div className="trust">
      <div className="wrap trust-row">
        {TRUST_STRIP.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  );
}