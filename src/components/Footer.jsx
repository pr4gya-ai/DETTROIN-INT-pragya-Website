import { FOOTER } from "../data/content.js";
 
export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap footer-grid">
        <div>
          <span className="brand-text" style={{ color: "white" }}>The Kalyani School</span>
          <p style={{ marginTop: 14, fontSize: 14, color: "rgba(255,255,255,0.65)", maxWidth: "32ch" }}>
            {FOOTER.address}
          </p>
          <p style={{ marginTop: 14, fontSize: 14 }}>
            <a href={`tel:${FOOTER.phone.replace(/\s/g, "")}`}>{FOOTER.phone}</a>
            <br />
            <a href={`mailto:${FOOTER.email}`}>{FOOTER.email}</a>
          </p>
        </div>
 
        {FOOTER.columns.map((col) => (
          <div key={col.title}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 The Kalyani School. All rights reserved.</span>
        <span>Concept redesign — original content © The Kalyani School</span>
      </div>
    </footer>
  );
}