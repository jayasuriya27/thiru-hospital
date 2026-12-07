import FacilitiesClient from "@/components/facilities/FacilitiesClient";
import "./page.css";

// Server component, so metadata can be exported here and goes into the <head>.
export const metadata = {
  title: "Facilities | Thiru Hospital",
  description:
    "Explore the advanced medical facilities at Dr. Thiru Neuro & Multi Speciality Hospital, Salem: ICU, CT scan, dialysis, EEG, EMG, ultrasound, 24-hour pharmacy and ambulance.",
};

export default function FacilitiesPage() {
  return <FacilitiesClient />;
}
