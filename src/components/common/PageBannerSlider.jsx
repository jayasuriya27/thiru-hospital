"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaHeartbeat, FaUserMd, FaPlus } from "react-icons/fa";
import "./page-banner-slider.css";

const icons = { heart: FaHeartbeat, doctor: FaUserMd };

/*
 * Reusable hero banner slider for every module.
 * <PageBannerSlider pageTitle="About Us" slides={banners.aboutUs} interval={5000} />
 * Auto-slides every `interval` ms, swipe on phone, centered dots.
 */

export default function PageBannerSlider({ pageTitle, slides = [], interval = 5000 }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef(null);
  const boxRef = useRef(null);
  const n = slides.length;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Auto change; the timer restarts after every change (auto, dot or swipe)
  useEffect(() => {
    if (n < 2 || hover || dragging || reduced) return;
    const t = setTimeout(() => setI((v) => (v + 1) % n), interval);
    return () => clearTimeout(t);
  }, [i, n, hover, dragging, reduced, interval]);

  // Phone swipe: slide follows the finger
  const onTouchStart = (e) => {
    start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    setDragging(true);
  };
  const onTouchMove = (e) => {
    if (!start.current) return;
    const dx = e.touches[0].clientX - start.current.x;
    const dy = e.touches[0].clientY - start.current.y;
    if (Math.abs(dx) < Math.abs(dy)) return;
    const atEdge = (i === 0 && dx > 0) || (i === n - 1 && dx < 0);
    setDragX(atEdge ? dx / 3 : dx);
  };
  const onTouchEnd = () => {
    const w = boxRef.current?.offsetWidth || 1;
    if (Math.abs(dragX) > w * 0.2) {
      const next = i + (dragX < 0 ? 1 : -1);
      if (next >= 0 && next < n) setI(next);
    }
    setDragX(0);
    setDragging(false);
    start.current = null;
  };

  return (
    <section
      ref={boxRef}
      className="pb"
      aria-roledescription="carousel"
      aria-label={`${pageTitle} banner`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onTouchCancel={onTouchEnd}
    >
      <div className={`pb-track ${dragging ? "dragging" : ""}`} style={{ transform: `translate3d(calc(${-i * 100}% + ${dragX}px), 0, 0)` }}>
        {slides.map((s, k) => {
          const Tag = k === 0 ? "h1" : "h2"; // one h1 per page
          const active = k === i;
          const CardIcon = icons[s.card?.icon] || FaHeartbeat;
          const tab = active ? 0 : -1;
          return (
            <div key={k} className={`pb-slide ${active ? "on" : ""}`} aria-hidden={!active} role="group" aria-label={`${k + 1} of ${n}`}>
              <div className="pb-bg" style={{ "--pb-img": `url(${s.image})` }} />
              <div className="pb-inner">
                <div className="pb-left">
                  {s.eyebrow && <span className="pb-eyebrow"><i aria-hidden="true" />{s.eyebrow}</span>}
                  <Tag className="pb-title">
                    {s.title} {s.accent && <em>{s.accent}</em>}
                  </Tag>
                  {s.text && <p className="pb-text">{s.text}</p>}
                  <div className="pb-actions">
                    {s.primary && <Link href={s.primary.href} className="pb-btn pb-btn-solid" tabIndex={tab}>{s.primary.label} <span aria-hidden="true">→</span></Link>}
                    {s.secondary && <Link href={s.secondary.href} className="pb-btn pb-btn-ghost" tabIndex={tab}>{s.secondary.label}</Link>}
                  </div>
                  {s.highlight && (
                    <div className="pb-note">
                      <span className="pb-note-icon"><FaPlus aria-hidden="true" /></span>
                      <div><strong>{s.highlight.title}</strong><small>{s.highlight.text}</small></div>
                    </div>
                  )}
                </div>

                {s.card && (
                  <aside className="pb-card">
                    <span className="pb-card-icon"><CardIcon aria-hidden="true" /></span>
                    <span className="pb-card-label">{s.card.label}</span>
                    <strong>{s.card.title}</strong>
                    <p>{s.card.text}</p>
                  </aside>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* dots, centered */}
      {n > 1 && (
        <div className="pb-dots">
          {slides.map((_, k) => (
            <button key={k} className={k === i ? "on" : ""} onClick={() => setI(k)} aria-label={`Go to banner ${k + 1}`} aria-current={k === i} />
          ))}
        </div>
      )}
    </section>
  );
}