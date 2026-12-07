import { FaMapMarkerAlt, FaUserMd, FaQuoteLeft } from "react-icons/fa";
import { Reveal, ImageSlot } from "./ui";
import { glance, stats, leadership, purpose, specialties } from "@/data/about";

export default function OverviewSection() {
  const { icon: SpecIcon, ...specImg } = specialties.image;
  const marquee = [...purpose.areas, ...purpose.areas];

  return (
    <>
      {/* 1. Story: sticky title + numbers on the left, text and images flowing on the right */}
      <section className="ab-section">
        <div className="container ab-story">
          <aside className="ab-side">
            <Reveal>
              <span className="ab-eyebrow">{glance.eyebrow}</span>
              <h2 className="ab-title">{glance.title}</h2>
              <dl className="ab-stats">
                {stats.map((s) => (
                  <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
                ))}
              </dl>
            </Reveal>
          </aside>

          <div className="ab-flow">
            {glance.items.map(({ label, text, image }, i) => {
              const { icon: Icon, ...img } = image;
              return (
                <Reveal key={label} className={`ab-block ${i % 2 ? "flip" : ""}`}>
                  <ImageSlot {...img} fallback={<Icon />} className="ab-block-img" />
                  <div className="ab-block-card">
                    <span className="ab-tag">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{label}</h3>
                    <p className="ab-text">{text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Leadership: dark band with arch portraits */}
      <section className="ab-lead">
        <div className="container ab-lead-grid">
          <Reveal>
            <span className="ab-eyebrow">Leadership</span>
            <h2 className="ab-title ab-title-sm">{leadership.heading}</h2>
            <p className="ab-lead-text">{leadership.text}</p>
          </Reveal>
          <Reveal delay={150} className="ab-arches">
            {leadership.people.map((p) => (
              <figure key={p.role} className="ab-arch">
                <ImageSlot src={p.src} alt={p.name || p.role} fallback={<FaUserMd />} className="ab-arch-img" />
                <figcaption>
                  <span className="ab-role">{p.role}</span>
                  {p.name && <strong>{p.name}</strong>}
                  {p.sub && <small>{p.sub}</small>}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. Purpose: tagline + scrolling villages */}
      <section className="ab-purpose">
        <div className="container">
          <Reveal>
            <span className="ab-eyebrow">Vision and purpose</span>
            <FaQuoteLeft className="ab-pq-mark" aria-hidden="true" />
            <blockquote className="ab-pq">{purpose.tagline}</blockquote>
            <p className="ab-text ab-center">{purpose.text}</p>
          </Reveal>
        </div>
        <div className="ab-marquee">
          <ul className="ab-mtrack">
            {marquee.map((a, i) => (
              <li key={i} className={i >= purpose.areas.length ? "dup" : ""} aria-hidden={i >= purpose.areas.length}>
                <FaMapMarkerAlt aria-hidden="true" />{a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Specialties: image + pill cloud */}
      <section className="ab-section ab-soft">
        <div className="container ab-spec-wrap">
          <Reveal className="ab-spec-media">
            <ImageSlot {...specImg} fallback={<SpecIcon />} />
            <span className="ab-spec-badge"><b>{specialties.items.length}</b> Specialties</span>
          </Reveal>
          <Reveal delay={120}>
            <span className="ab-eyebrow">Specialty being</span>
            <h2 className="ab-title ab-title-sm">Departments We Serve</h2>
            <p className="ab-text">{specialties.intro}</p>
            <ul className="ab-pills">
              {specialties.items.map(({ name, icon: Icon }) => (
                <li key={name}><span><Icon aria-hidden="true" /></span>{name}</li>
              ))}
            </ul>
            {specialties.closing.map((p, i) => <p key={i} className="ab-text">{p}</p>)}
          </Reveal>
        </div>
      </section>
    </>
  );
}