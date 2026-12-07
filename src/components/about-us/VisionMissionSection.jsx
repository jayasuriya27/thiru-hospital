"use client";
import { useEffect, useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { vmq, quotes } from "@/data/about";

// Image accordion (Vision / Mission / Quality) + auto-rotating quote
export default function VisionMissionSection() {
  const [on, setOn] = useState(0);
  const [q, setQ] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (hold) return;
    const t = setTimeout(() => setQ((v) => (v + 1) % quotes.length), 6000);
    return () => clearTimeout(t);
  }, [q, hold]);

  return (
    <section className="ab-section">
      <div className="container">
        <div className="ab-head">
          <span className="ab-eyebrow">What drives us</span>
          <h2 className="ab-title">Vision, Mission &amp; Quality</h2>
        </div>

        <div className="ab-acc">
          {vmq.map(({ key, title, text, src, icon: Icon }, i) => (
            <article
              key={key}
              role="button"
              tabIndex={0}
              aria-expanded={on === i}
              className={`ab-pane ${on === i ? "on" : ""}`}
              style={{ "--img": `url(${src})` }}
              onClick={() => setOn(i)}
              onFocus={() => setOn(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
            >
              <span className="ab-pane-ico"><Icon aria-hidden="true" /></span>
              <span className="ab-pane-shut" aria-hidden="true">{title}</span>
              <div className="ab-pane-body">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="ab-qs" onPointerEnter={(e) => e.pointerType === "mouse" && setHold(true)} onPointerLeave={() => setHold(false)}>
          <FaQuoteLeft className="ab-qs-mark" aria-hidden="true" />
          <figure key={q} className="ab-qs-fig" aria-live="polite">
            <blockquote>{quotes[q].text}</blockquote>
            {quotes[q].author && <figcaption>— {quotes[q].author}</figcaption>}
          </figure>
          <div className="ab-qs-dots">
            {quotes.map((_, k) => (
              <button key={k} className={k === q ? "on" : ""} onClick={() => setQ(k)} aria-label={`Quote ${k + 1}`} aria-current={k === q} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}