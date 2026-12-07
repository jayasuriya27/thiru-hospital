import Carousel from "./Carousel";
import { SectionTitle } from "./Departments";
import { timings } from "@/data/home";

export default function DoctorTimings() {
  return (
    <section className="hm-section hm-section-tight">
      <div className="hm-container">
        <SectionTitle title={timings.title} />
        <Carousel label="Doctors timing">
          {timings.items.map((t) => (
            <li className="hm-slide" key={t.image}>
              <div className="hm-timing">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.image} alt={t.alt} loading="lazy" draggable="false" />
              </div>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
