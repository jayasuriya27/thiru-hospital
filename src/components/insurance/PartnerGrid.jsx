"use client";
import { useMemo, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { partners, partnerTabs } from "@/data/insurance";

const typeClass = {
  "Private insurers": "t-private",
  TPAs: "t-tpa",
  "Government schemes": "t-gov",
};

export default function PartnerGrid() {
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c = { All: partners.length };
    partners.forEach((p) => (c[p.type] = (c[p.type] || 0) + 1));
    return c;
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return partners.filter(
      (p) => (tab === "All" || p.type === tab) && (!q || p.name.toLowerCase().includes(q))
    );
  }, [tab, query]);

  return (
    <div>
      <div className="partner-tools">
        <div className="tabs" role="tablist" aria-label="Insurance type">
          {partnerTabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              className={`tab ${tab === t ? "on" : ""}`}
              onClick={() => setTab(t)}
            >
              {t} <span className="tab-count">{counts[t] || 0}</span>
            </button>
          ))}
        </div>
        <label className="search">
          <FaSearch aria-hidden="true" />
          <input
            type="search"
            placeholder="Search your insurance company"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search insurance company"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label="Clear search">
              <FaTimes />
            </button>
          )}
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {list.length} of {partners.length}
      </p>

      {list.length ? (
        <ul className="partner-grid">
          {list.map((p) => (
            <li key={p.name} className="partner">
              {p.logo ? (
                <span className="p-logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={`${p.name} logo`} loading="lazy" draggable="false" />
                </span>
              ) : (
                <span className={`p-badge ${typeClass[p.type]}`}>{p.short}</span>
              )}
              <span className="p-name">{p.name}</span>
              <span className="p-type">{p.type}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <p><strong>No match for &ldquo;{query}&rdquo;.</strong></p>
          <p>Your insurer may still be accepted. Call our insurance desk or use the enquiry form below.</p>
        </div>
      )}
    </div>
  );
}
