import { FaShieldAlt, FaHeadset, FaBolt, FaFileInvoiceDollar } from "react-icons/fa";
import { benefits } from "@/data/insurance";

const icons = { shield: FaShieldAlt, desk: FaHeadset, bolt: FaBolt, bill: FaFileInvoiceDollar };

export default function Benefits() {
  return (
    <ul className="benefits">
      {benefits.map((b) => {
        const Icon = icons[b.icon];
        return (
          <li key={b.title}>
            <span className="benefit-icon"><Icon /></span>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
