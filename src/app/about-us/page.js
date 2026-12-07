import PageBannerSlider from "@/components/common/PageBannerSlider";
import { banners } from "@/data/banners";
import OverviewSection from "@/components/about-us/OverviewSection";
import VisionMissionSection from "@/components/about-us/VisionMissionSection";
import DoctorsSection from "@/components/about-us/DoctorsSection";
import "@/components/about-us/about.css";

export const metadata = {
  title: "About Us | Thiru Hospital",
  description:
    "About Dr. Thiru Neuro & Multi Speciality Hospital, Salem: overview, vision and mission, and our team of doctors.",
};

// Header dropdown links: /about-us#overview, /about-us#vision-mission, /about-us#our-doctors
export default function Page() {
  return (
    <>
      <div id="overview" className="ab-anchor">
        <PageBannerSlider pageTitle="About Us" slides={banners.aboutUs} />
        <OverviewSection />
      </div>

      <div id="vision-mission" className="ab-anchor">
        <VisionMissionSection />
      </div>

      <div id="our-doctors" className="ab-anchor">
        <DoctorsSection />
      </div>
    </>
  );
}