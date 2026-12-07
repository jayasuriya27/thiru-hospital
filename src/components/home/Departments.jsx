/*import Link from "next/link";
import Carousel from "./Carousel";
import { departments } from "@/data/home";

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="hm-sec-title">
      <h2>{title}</h2>
      {subtitle && (
        <p>
          <svg className="hm-wave" viewBox="0 0 60 14" aria-hidden="true"><path d="M2 8c5-8 10-8 14 0s9 8 14 0 9-8 14 0 8 6 12 2" fill="none" stroke="#1a61d9" strokeWidth="2.5" strokeLinecap="round" /></svg>
          <i className="hm-dot" aria-hidden="true" />
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function Departments() {
  return (
    <section className="hm-section">
      <div className="hm-container">
        <SectionTitle title={departments.title} subtitle={departments.subtitle} />
        <Carousel label="Our departments">
          {departments.items.map((d) => (
            <li className="hm-slide" key={d.name}>
              <Link href={d.href} className="hm-dept">
                {/* eslint-disable-next-line @next/next/no-img-element }
                <img src={d.image} alt={d.name} loading="lazy" draggable="false" />
                <h3>{d.name}</h3>
              </Link>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
*/

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import Carousel from "./Carousel";
import { departments } from "@/data/home";

export function SectionTitle({ title, subtitle }) {
  return (
    <div className="hm-sec-title">
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default function Departments() {
  return (
    <section className="hm-section">
      <div className="hm-container">
        <SectionTitle title={departments.title} subtitle={departments.subtitle} />
        <Carousel label="Our departments">
          {departments.items.map((d) => (
            <li className="hm-slide" key={d.name}>
              <Link href={d.href} className="hm-dept">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={d.image} alt={d.name} loading="lazy" draggable="false" />
                <div className="hm-dept-body">
                  <h3>{d.name}</h3>
                  <span className="hm-dept-go" aria-hidden="true"><FaArrowRight /></span>
                </div>
              </Link>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
