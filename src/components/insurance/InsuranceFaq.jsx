"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { faqs } from "@/data/insurance";

export default function InsuranceFaq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{f.q}</span>
                {isOpen ? <FaMinus /> : <FaPlus />}
              </button>
            </h3>
            {isOpen && <p id={`faq-${i}`}>{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
