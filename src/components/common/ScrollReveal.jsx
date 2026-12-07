"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Light fade-up animation for sections and cards as they scroll into view.
// - Skips users who prefer reduced motion
// - Skips anything already visible on first paint (no flash on page load)
// - Content stays visible if JavaScript is off (the class is added by script)
const TARGETS = [
  ".hm-sec-title",
  ".hm-glance-text",
  ".hm-stats-list",
  ".hm-timing",
  ".hm-cta-panel",
  ".department-card",
  ".doctor-card",
  ".departments-heading",
  ".doctors-heading",
  ".gallery-main-heading",
  ".gallery-section-heading",
  ".gallery-quick-nav",
  ".event-card",
  ".th-service-card",
  ".th-care-row",
  ".th-stats",
  ".contact-info-card",
  ".contact-panel",
  ".fac-card",
  ".ab-head",
  ".ab-block-card",
  ".ab-arch",
  ".sec-head",
  ".partner",
  ".steps li",
  ".checklist",
  ".enquiry",
  ".faq-item",
].join(",");

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    const vh = window.innerHeight;
    document.querySelectorAll(TARGETS).forEach((el) => {
      if (el.classList.contains("reveal")) {
        // Left over from an earlier run: keep watching it so it can never stay hidden
        if (!el.classList.contains("is-visible")) io.observe(el);
        return;
      }
      // Already on screen at load: leave it alone
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      // Small stagger for siblings in a grid (max 4 steps)
      const index = Array.prototype.indexOf.call(el.parentElement?.children || [], el);
      el.style.setProperty("--reveal-delay", `${Math.min(Math.max(index, 0), 4) * 70}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
