"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  FaImages,
  FaChevronDown,
  FaChevronUp,
  FaSearchPlus,
  FaTimes,
  FaVideo,
} from "react-icons/fa";
import ImageLightbox from "./ImageLightbox";

export default function EventGallery({ events = [], highlightVideos = [] }) {
  const [selectedEventId, setSelectedEventId] = useState(
    events[0]?.id ?? null
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const albumSectionRef = useRef(null);

  const selectedEvent =
    events.find((event) => event.id === selectedEventId) || null;

  const handleEventSelect = (eventId) => {
    setLightboxIndex(null);

    if (selectedEventId === eventId) {
      setSelectedEventId(null);
      return;
    }

    setSelectedEventId(eventId);

    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        const albumEl = albumSectionRef.current;
        if (!albumEl) return;

        const rect = albumEl.getBoundingClientRect();
        const isOutsideView =
          rect.top > window.innerHeight - 100 || rect.top < 90;

        if (isOutsideView) {
          albumEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  };

  if (!events || events.length === 0) {
    return (
      <div className="gallery-empty-state" role="status">
        <FaImages className="gallery-empty-icon" aria-hidden="true" />
        <p>Event photos will be updated soon.</p>
      </div>
    );
  }

  return (
    <div className="event-gallery-wrapper">
      <div className="event-cards-grid">
        {events.map((event) => {
          const isSelected = event.id === selectedEventId;
          const photoCount = event.images.length;
          const videoCount = event.videos?.length || 0;

          return (
            <button
              key={event.id}
              type="button"
              className={`event-card ${isSelected ? "selected" : ""}`}
              aria-pressed={isSelected}
              onClick={() => handleEventSelect(event.id)}
            >
              <div className="event-card-image-wrap">
                <Image
                  src={event.cover}
                  alt={event.title}
                  width={600}
                  height={400}
                  sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="event-card-image"
                />
                <span className="event-card-count">
                  {photoCount} {photoCount === 1 ? "Photo" : "Photos"}
                  {videoCount > 0
                    ? ` · ${videoCount} ${videoCount === 1 ? "Video" : "Videos"}`
                    : ""}
                </span>
                {isSelected && (
                  <span className="event-card-selected-badge">Selected</span>
                )}
              </div>

              <div className="event-card-body">
                <h3>{event.title}</h3>
                {event.subtitle && (
                  <p className="event-card-subtitle">{event.subtitle}</p>
                )}

                <span className="event-card-indicator">
                  <FaImages aria-hidden="true" />
                  <span>{isSelected ? "Hide Photos" : "View Photos"}</span>
                  {isSelected ? (
                    <FaChevronUp className="event-card-chevron" aria-hidden="true" />
                  ) : (
                    <FaChevronDown className="event-card-chevron" aria-hidden="true" />
                  )}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedEvent && (
        <div
          ref={albumSectionRef}
          className="event-album-panel"
          aria-live="polite"
        >
          <div className="event-album-header">
            <div className="event-album-title-group">
              <span className="event-album-badge">EVENT ALBUM</span>
              <h3>{selectedEvent.title}</h3>
              <p>
                Showing {selectedEvent.images.length}{" "}
                {selectedEvent.images.length === 1 ? "photo" : "photos"}
                {selectedEvent.videos?.length > 0
                  ? ` and ${selectedEvent.videos.length} ${
                      selectedEvent.videos.length === 1 ? "video" : "videos"
                    }`
                  : ""}
                . Click any photo to enlarge.
              </p>
            </div>

            <button
              type="button"
              className="event-album-close"
              onClick={() => {
                setSelectedEventId(null);
                setLightboxIndex(null);
              }}
            >
              <FaTimes aria-hidden="true" />
              <span>Close Album</span>
            </button>
          </div>

          {selectedEvent.images.length > 0 ? (
            <div className="gallery-category-images">
              {selectedEvent.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className="gallery-image-card gallery-image-button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Preview ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={600}
                    height={450}
                    sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="gallery-card-image"
                  />
                  <span className="gallery-image-zoom" aria-hidden="true">
                    <FaSearchPlus />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="gallery-empty-state" role="status">
              <FaImages className="gallery-empty-icon" aria-hidden="true" />
              <p>No photos available for this event yet.</p>
            </div>
          )}

          {selectedEvent.videos && selectedEvent.videos.length > 0 && (
            <div className="event-video-section">
              <h4 className="event-video-heading">
                <FaVideo aria-hidden="true" />
                <span>Event Video</span>
              </h4>
              <div className="event-video-grid">
                {selectedEvent.videos.map((video) => (
                  <div key={video.src} className="event-video-card">
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="event-video-player"
                      aria-label={video.title}
                    >
                      <source src={video.src} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                    <p className="event-video-caption">{video.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <ImageLightbox
            images={selectedEvent.images}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
            title={selectedEvent.title}
          />
        </div>
      )}

      {highlightVideos && highlightVideos.length > 0 && (
        <div className="event-highlights-box">
          <h3 className="event-video-heading">
            <FaVideo aria-hidden="true" />
            <span>Events 2024–2025 Video Highlights</span>
          </h3>
          <div className="event-video-grid">
            {highlightVideos.map((video) => (
              <div key={video.src} className="event-video-card">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="event-video-player"
                  aria-label={video.title}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <p className="event-video-caption">{video.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
