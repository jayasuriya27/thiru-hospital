/*"use client";
import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Scroll-snap carousel. 3 cards on desktop, 2 on tablet, 1 on mobile (see home.css).
// Usage: <Carousel label="Departments">{cards as <li className="hm-slide">}</Carousel>
export default function Carousel({ label, children }) {
  const ref = useRef(null);

  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild;
    const step = first ? first.getBoundingClientRect().width + 36 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="hm-carousel" role="region" aria-label={label}>
      <button type="button" className="hm-car-arrow prev" onClick={() => scroll(-1)} aria-label="Previous">
        <FaChevronLeft />
      </button>
      <ul className="hm-car-track" ref={ref}>{children}</ul>
      <button type="button" className="hm-car-arrow next" onClick={() => scroll(1)} aria-label="Next">
        <FaChevronRight />
      </button>
    </div>
  );
}*/

"use client";
import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Scroll-snap carousel. 3 cards on desktop, 2 on tablet, 1 on mobile (see home.css).
// Usage: <Carousel label="Departments">{cards as <li className="hm-slide">}</Carousel>
export default function Carousel({ label, children }) {
  const ref = useRef(null);

  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    const first = el.firstElementChild;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first ? first.getBoundingClientRect().width + gap : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="hm-carousel" role="region" aria-label={label}>
      <button type="button" className="hm-car-arrow prev" onClick={() => scroll(-1)} aria-label="Previous">
        <FaChevronLeft />
      </button>
      <ul className="hm-car-track" ref={ref}>{children}</ul>
      <button type="button" className="hm-car-arrow next" onClick={() => scroll(1)} aria-label="Next">
        <FaChevronRight />
      </button>
    </div>
  );
}

