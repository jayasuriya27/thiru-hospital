"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/home";

const IMAGE_SECONDS = 5; // a picture banner stays this long before moving on
const SWIPE_MIN_PX = 50;  // minimum horizontal distance that counts as a swipe

// Home banner: auto-scrolling slider (video + pictures) with a headline on each slide.
// - Video banner: moves on only after the video has finished playing.
// - Picture banner: moves on after IMAGE_SECONDS.
// - Dots at the bottom and swipe (on touch screens) let the visitor go to any banner.
export default function HomeHero() {
  const count = heroSlides.length;
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const videoRefs = useRef([]);
  const touchStart = useRef(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  // Only the visible slide's video plays, always from the start.
  useEffect(() => {
    let fallback;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i !== index) { v.pause(); return; }
      v.currentTime = 0;
      // If the browser blocks autoplay, move on after a few seconds instead of getting stuck.
      v.play().catch(() => {
        if (count > 1) fallback = setTimeout(next, 5000);
      });
    });
    return () => clearTimeout(fallback);
  }, [index, count, next]);

  // Picture banner timer. It restarts every time the banner changes (auto, dot click or swipe).
  useEffect(() => {
    const slide = heroSlides[index];
    if (slide.type !== "image" || hover || count < 2) return;
    const t = setTimeout(next, IMAGE_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [index, hover, count, next]);

  // Swipe support for touch screens.
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touchStart.current || count < 2) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    // Ignore small moves and mostly vertical moves (the visitor is scrolling the page).
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  };

  // Pause picture banners only for a real mouse; on touch screens a tap must not freeze the slider.
  const onPointerEnter = (e) => { if (e.pointerType === "mouse") setHover(true); };
  const onPointerLeave = (e) => { if (e.pointerType === "mouse") setHover(false); };

  return (
    <section
      className="hm-hero"
      aria-label="Thiru Hospital"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hm-hero-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {heroSlides.map((s, i) => {
          const Title = i === 0 ? "h1" : "h2";
          return (
            <div className="hm-hero-slide" key={s.src || s.image} aria-hidden={i !== index}>
              {s.type === "video" ? (
                <video
                  ref={(el) => (videoRefs.current[i] = el)}
                  src={s.src}
                  poster={s.poster}
                  muted
                  playsInline
                  loop={count === 1}
                  preload="auto"
                  onEnded={next}
                  onError={() => { if (i === index && count > 1) next(); }}
                  aria-label={s.alt}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.image} alt={s.alt} draggable="false" loading={i === 0 ? "eager" : "lazy"} />
              )}
              {s.title && (
                <div className="hm-hero-copy">
                  <div className="hm-container">
                    <div className="hm-hero-copy-inner">
                      <Title className="hm-hero-title">{s.title}</Title>
                      {s.text && <p className="hm-hero-text">{s.text}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Dots: one per banner, click to go to that banner (forward or back) */}
      {count > 1 && (
        <div className="hm-hero-dots" role="tablist" aria-label="Choose banner">
          {heroSlides.map((s, i) => (
            <button
              key={s.src || s.image}
              type="button"
              role="tab"
              className={`hm-hero-dot ${i === index ? "on" : ""}`}
              aria-selected={i === index}
              aria-label={`Go to banner ${i + 1} of ${count}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </section>
  );
}