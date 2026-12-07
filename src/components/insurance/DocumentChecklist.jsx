"use client";
import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { documents } from "@/data/insurance";

export default function DocumentChecklist() {
  const [done, setDone] = useState([]);
  const toggle = (id) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const pct = Math.round((done.length / documents.length) * 100);

  return (
    <div className="checklist">
      <div className="progress-head">
        <strong>{done.length} of {documents.length} ready</strong>
        {done.length > 0 && (
          <button type="button" className="link-btn" onClick={() => setDone([])}>Reset</button>
        )}
      </div>
      <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${pct}%` }} />
      </div>
      <ul>
        {documents.map((d) => {
          const on = done.includes(d.id);
          return (
            <li key={d.id}>
              <label className={`doc ${on ? "on" : ""}`}>
                <input type="checkbox" checked={on} onChange={() => toggle(d.id)} />
                <span className="box" aria-hidden="true">{on && <FaCheck />}</span>
                <span>
                  <span className="doc-label">{d.label}</span>
                  <span className="doc-hint">{d.hint}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      {pct === 100 && <p className="all-set">You have everything. Show these at the insurance desk.</p>}
    </div>
  );
}
