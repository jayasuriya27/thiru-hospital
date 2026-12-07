
import Link from "next/link";
import { cta } from "@/data/home";

export default function CtaBand() {
  return (
    <section className="hm-cta" aria-label="Book an appointment">
      <div className="hm-container">
        <div className="hm-cta-panel">
          <div>
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <div className="hm-cta-actions">
            <a className="hm-btn hm-btn-navy" href={cta.primary.href}>{cta.primary.label}</a>
            <Link className="hm-btn hm-btn-outline" href={cta.secondary.href}>{cta.secondary.label}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
