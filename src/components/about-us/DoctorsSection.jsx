"use client";
import { useMemo, useState } from "react";
import { FaSearch, FaIdBadge, FaWhatsapp, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";
import { doctors, doctorGroups, specialtyArt, defaultArt } from "@/data/doctors";
import "./doctors.css";

const all = doctors.map((d, id) => ({ ...d, id }));
const groupLabel = Object.fromEntries(doctorGroups.map((g) => [g.key, g.label]));
const counts = Object.fromEntries(doctorGroups.map((g) => [g.key, g.key === "all" ? all.length : all.filter((d) => d.group === g.key).length]));

const initials = (name) =>
  name.replace(/^Dr\.?\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// Doctor photo; if the file is missing, falls back to initials
function Avatar({ doctor, imgClass, textClass, lazy = false }) {
  const [bad, setBad] = useState(false);
  if (doctor.photo && !bad) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={imgClass} src={doctor.photo} alt={doctor.name} loading={lazy ? "lazy" : undefined} onError={() => setBad(true)} />;
  }
  return <span className={textClass} aria-hidden="true">{initials(doctor.name)}</span>;
}

// Specialty background (image if available + big faded icon)
function Backdrop({ art }) {
  const [bad, setBad] = useState(false);
  const Icon = art.icon;
  return (
    <>
      {art.img && !bad && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="dr-art" src={art.img} alt="" onError={() => setBad(true)} />
      )}
      <Icon className="dr-art-icon" aria-hidden="true" />
    </>
  );
}

export default function DoctorsSection() {
  const [group, setGroup] = useState("all");
  const [query, setQuery] = useState("");
  const [pick, setPick] = useState(0); // first doctor (Chairman) is shown by default

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter((d) => (group === "all" || d.group === group) && (!q || `${d.name} ${d.degree} ${d.specialty}`.toLowerCase().includes(q)));
  }, [group, query]);

  const idx = Math.max(0, list.findIndex((d) => d.id === pick));
  const active = list[idx];
  const step = (d) => setPick(list[(idx + d + list.length) % list.length].id);

  const waText = active ? `Hello, I would like to consult ${active.name} (${active.specialty}).` : "";

  return (
    <section className="ab-section ab-soft">
      <div className="container">
        <div className="ab-head">
          <span className="ab-eyebrow">Our doctors</span>
          <h2 className="ab-title">Meet Our Team of Doctors</h2>
          <p className="ab-text ab-center">Experienced, qualified specialists across neurology, surgery and medicine, working together for your care.</p>
        </div>

        <div className="dr-tools">
          <label className="dr-search">
            <FaSearch aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or specialty" aria-label="Search doctors" />
          </label>
          <div className="dr-tabs" role="tablist" aria-label="Filter doctors">
            {doctorGroups.map(({ key, label, icon: Icon }) => (
              <button key={key} role="tab" aria-selected={group === key} className={`dr-tab ${group === key ? "on" : ""}`} onClick={() => setGroup(key)}>
                <Icon aria-hidden="true" /> {label} <b>{counts[key]}</b>
              </button>
            ))}
          </div>
        </div>

        {!active ? (
          <p className="dr-empty">No doctor found. Try a different name or specialty.</p>
        ) : (
          <div className="dr-layout">
            {/* roster (left) */}
            <div className="dr-roster-wrap">
              <div className="dr-roster" role="list" aria-label="Doctors list">
                {list.map((d) => (
                  <button key={d.id} role="listitem" className={`dr-row g-${d.group} ${d.id === active.id ? "on" : ""}`} onClick={() => setPick(d.id)} aria-current={d.id === active.id}>
                    <span className="dr-mini">
                      <Avatar doctor={d} imgClass="dr-mini-img" textClass="dr-mini-txt" lazy />
                    </span>
                    <span className="dr-row-text">
                      <strong>{d.name}</strong>
                      <small>{d.specialty}</small>
                    </span>
                    <FaChevronRight className="dr-row-arrow" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>

            {/* spotlight (right) */}
            <article key={active.id} className={`dr-spot g-${active.group}`} aria-live="polite">
              <div className="dr-photo">
                <Backdrop art={specialtyArt[active.specialty] || defaultArt} />
                <div className="dr-portrait">
                  <Avatar doctor={active} imgClass="dr-portrait-img" textClass="dr-initials" />
                </div>
                <span className="dr-badge">{groupLabel[active.group]}</span>
              </div>

              <div className="dr-info">
                <span className="dr-eyebrow">{active.specialty}</span>
                <h3 className="dr-name">{active.name}</h3>
                <p className="dr-degree">{active.degree}</p>

                <div className="dr-facts">
                  <div><small>Specialty</small><strong>{active.specialty}</strong></div>
                  <div><small>Registration No</small><strong>{active.reg ? <><FaIdBadge aria-hidden="true" /> {active.reg}</> : "—"}</strong></div>
                </div>

                <div className="dr-actions">
                  <a className="dr-btn dr-btn-wa" href={whatsappLink(siteConfig.whatsappNumber, waText)} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Chat on WhatsApp</a>
                </div>

                <div className="dr-nav">
                  <span>{idx + 1} <i>/</i> {list.length}</span>
                  <div>
                    <button onClick={() => step(-1)} aria-label="Previous doctor" disabled={list.length < 2}><FaChevronLeft /></button>
                    <button onClick={() => step(1)} aria-label="Next doctor" disabled={list.length < 2}><FaChevronRight /></button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}