import PageBannerSlider from "@/components/common/PageBannerSlider";
import EventGallery from "@/components/gallery/EventGallery";
import ImageGallery from "@/components/gallery/ImageGallery";
import { banners } from "@/data/banners";
import {
  ourGalleryImages,
  eventAlbums,
  eventHighlightVideos,
  galleryCategories,
} from "@/data/gallery";
import "./gallery.css";

export const metadata = {
  title: "Gallery | Thiru Hospital",
  description:
    "Photos and videos of Thiru Hospital events, facilities, casualty and emergency ward, departments, OPD, operation theatre and pharmacy.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBannerSlider pageTitle="Gallery" slides={banners.gallery} />

      <div className="gallery-main-section" id="gallery-top">
        <div className="gallery-main-heading">
          <span>Thiru Hospital</span>
          <h2>Our Gallery</h2>
          <p>
            Explore our hospital events, modern clinical facilities,
            departments, and memorable community healthcare moments.
          </p>
        </div>

        {/* Category Quick Jump Links */}
        <nav className="gallery-quick-nav" aria-label="Gallery categories">
          {galleryCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="gallery-quick-link"
            >
              {category.name}
            </a>
          ))}
        </nav>

        {/* Featured Hospital Highlights */}
        <div className="gallery-highlights-wrap">
          <ImageGallery
            images={ourGalleryImages}
            title="Our Gallery"
            priorityCount={2}
          />
        </div>

        {/* Gallery Categories */}
        <div className="gallery-sections">
          {galleryCategories.map((category, index) => (
            <section
              key={category.id}
              id={category.id}
              className="gallery-category-section"
            >
              <div className="gallery-section-heading">
                <span className="gallery-section-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h2>{category.name}</h2>
                  <p>{category.description}</p>
                </div>
              </div>

              {category.type === "events" ? (
                <EventGallery
                  events={eventAlbums}
                  highlightVideos={eventHighlightVideos}
                />
              ) : (
                <ImageGallery
                  images={category.images}
                  title={category.name}
                  emptyMessage={category.emptyMessage}
                />
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}