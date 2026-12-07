"use client";

import { useState } from "react";
import Image from "next/image";
import { FaImages, FaSearchPlus } from "react-icons/fa";
import ImageLightbox from "./ImageLightbox";

export default function ImageGallery({
  images = [],
  title = "",
  emptyMessage = "Gallery photos will be updated soon.",
  priorityCount = 0,
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!images || images.length === 0) {
    return (
      <div className="gallery-empty-state" role="status">
        <FaImages className="gallery-empty-icon" aria-hidden="true" />
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      <div className="gallery-category-images">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="gallery-image-card gallery-image-button"
            onClick={() => setLightboxIndex(index)}
            aria-label={`Preview ${image.alt || `${title} photo ${index + 1}`}`}
          >
            <Image
              src={image.src}
              alt={image.alt || `${title} image ${index + 1}`}
              width={600}
              height={450}
              sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="gallery-card-image"
              priority={index < priorityCount}
            />
            <span className="gallery-image-zoom" aria-hidden="true">
              <FaSearchPlus />
            </span>
          </button>
        ))}
      </div>

      <ImageLightbox
        images={images}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        title={title}
      />
    </>
  );
}
