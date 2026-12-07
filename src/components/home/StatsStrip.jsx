import { FaHeartbeat, FaClinicMedical, FaBrain } from "react-icons/fa";
import { stats } from "@/data/home";

const icons = { heart: FaHeartbeat, cross: FaClinicMedical, brain: FaBrain };

export default function StatsStrip() {
  return (
    <section className="hm-stats" aria-label="Hospital numbers">
      <ul className="hm-stats-list">
        {stats.map((s) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.label}>
              <Icon className="hm-stat-icon" aria-hidden="true" />
              <div>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
