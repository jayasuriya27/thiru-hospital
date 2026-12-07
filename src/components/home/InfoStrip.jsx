import { FaRegClock, FaBriefcaseMedical, FaUserMd } from "react-icons/fa";
import { infoItems } from "@/data/home";

const icons = { clock: FaRegClock, kit: FaBriefcaseMedical, doctor: FaUserMd };

export default function InfoStrip() {
  return (
    <section className="hm-info" aria-label="Contact information">
      <ul className="hm-info-list">
        {infoItems.map((it) => {
          const Icon = icons[it.icon];
          const Title = it.href ? "a" : "span";
          return (
            <li key={it.text}>
              <Icon className="hm-info-icon" aria-hidden="true" />
              <Title className="hm-info-title" {...(it.href ? { href: it.href } : {})}>{it.title}</Title>
              <p>{it.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
