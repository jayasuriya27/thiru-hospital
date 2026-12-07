"use client";

import { useEffect } from "react";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ImageLightbox({
  images = [],
  currentIndex,
  onClose,
  onNavigate,
  title = "",
}) {
  const isOpen =
    currentIndex !== null &&
    currentIndex !== undefined &&
    images.length > 0;

  const safeIndex = isOpen
    ? ((currentIndex % images.length) + images.length) % images.length
    : 0;

  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && hasMultiple) {
        onNavigate((safeIndex - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight" && hasMultiple) {
        onNavigate((safeIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, hasMultiple, safeIndex, images.length, onClose, onNavigate]);

  if (!isOpen) return null;

  const activeImage = images[safeIndex];

  const handlePrev = (event) => {
    event.stopPropagation();
    onNavigate((safeIndex - 1 + images.length) % images.length);
  };

  const handleNext = (event) => {
    event.stopPropagation();
    onNavigate((safeIndex + 1) % images.length);
  };

  return (
    <div
      className="gallery-lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title || activeImage.alt || "Image preview"}
      onClick={onClose}
    >
      <button
        type="button"
        className="gallery-lightbox-close"
        aria-label="Close image preview"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
      >
        <FaTimes />
      </button>

      {hasMultiple && (
        <button
          type="button"
          className="gallery-lightbox-nav gallery-lightbox-prev"
          aria-label="Previous image"
          onClick={handlePrev}
        >
          <FaChevronLeft />
        </button>
      )}

      <div
        className="gallery-lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="gallery-lightbox-image-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeImage.src}
            alt={activeImage.alt || title || "Gallery preview image"}
            className="gallery-lightbox-image"
          />
        </div>

        <div className="gallery-lightbox-footer">
          <p className="gallery-lightbox-caption">
            {title ? `${title} — ${activeImage.alt}` : activeImage.alt}
          </p>
          <span className="gallery-lightbox-counter">
            {safeIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      {hasMultiple && (
        <button
          type="button"
          className="gallery-lightbox-nav gallery-lightbox-next"
          aria-label="Next image"
          onClick={handleNext}
        >
          <FaChevronRight />
        </button>
      )}
    </div>
  );
}
