import HomeHero from "@/components/home/HomeHero";
import InfoStrip from "@/components/home/InfoStrip";
import AtAGlance from "@/components/home/AtAGlance";
import StatsStrip from "@/components/home/StatsStrip";
import Departments from "@/components/home/Departments";
import DoctorTimings from "@/components/home/DoctorTimings";
import VideoQuotes from "@/components/home/VideoQuotes";
import CtaBand from "@/components/home/CtaBand";
import "@/styles/home.css";

export const metadata = {
  title: "Home | Thiru Hospital",
  description:
    "Thiru Neuro & Multi Speciality Hospital, Ammapet, Salem. Expert neurologists and neurosurgeons, 24/7 emergency care, ICU and cashless insurance treatment.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <InfoStrip />
      <AtAGlance />
      <StatsStrip />
      <Departments />
      <DoctorTimings />
      <VideoQuotes />
      <CtaBand />
    </>
  );
}

