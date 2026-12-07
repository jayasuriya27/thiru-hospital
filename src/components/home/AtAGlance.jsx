/*import Link from "next/link";
import { glance } from "@/data/home";

export default function AtAGlance() {
  const left = glance.images.slice(0, 2);
  const right = glance.images.slice(2);
  const Col = ({ list, shift }) => (
    <div className={`hm-glance-col ${shift ? "shift" : ""}`}>
      {list.map((im) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={im.src} src={im.src} alt={im.alt} loading="lazy" draggable="false" />
      ))}
    </div>
  );

  return (
    <section className="hm-glance">
      <div className="hm-container hm-glance-grid">
        <div className="hm-glance-text">
          <p className="hm-eyebrow">{glance.eyebrow}</p>
          <h2 className="hm-glance-title">
            <strong>{glance.titleBold}</strong> {glance.titleLight}
          </h2>
          <p className="hm-glance-lead">{glance.lead}</p>
          {glance.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <Link href={glance.button.href} className="hm-btn-navy">{glance.button.label}</Link>
        </div>
        <div className="hm-glance-pics">
          <Col list={left} />
          <Col list={right} shift />
        </div>
      </div>
    </section>
  );
}*/

import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import { glance } from "@/data/home";

export default function AtAGlance() {
  const [first, ...rest] = glance.paragraphs;
  return (
    <section className="hm-glance">
      <div className="hm-container hm-glance-grid">
        <div className="hm-mosaic">
          {glance.images.map((im) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={im.src} src={im.src} alt={im.alt} loading="lazy" draggable="false" />
          ))}
        </div>

        <div className="hm-glance-text">
          <p className="hm-eyebrow">{glance.eyebrow}</p>
          <h2 className="hm-glance-title">
            <strong>{glance.titleBold}</strong> {glance.titleLight}
          </h2>
          <p className="hm-glance-lead">{glance.lead}</p>
          {first && <p>{first}</p>}
          {glance.highlights?.length > 0 && (
            <ul className="hm-checks">
              {glance.highlights.map((h) => (
                <li key={h}><FaCheckCircle aria-hidden="true" />{h}</li>
              ))}
            </ul>
          )}
          {rest.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <Link href={glance.button.href} className="hm-btn hm-btn-navy">{glance.button.label}</Link>
        </div>
      </div>
    </section>
  );
}

