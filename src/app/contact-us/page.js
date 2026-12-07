import ContactUsClient from "@/components/contact-us/ContactUsClient";
import "./page.css";

// Server component: metadata goes into <head>. The interactive page is in the client component.
export const metadata = {
  title: "Contact Us | Thiru Hospital",
  description:
    "Contact Thiru Neuro & Multi Speciality Hospital, Ammapet, Salem. Phone, email, address and map. Emergency line open 24/7.",
};

export default function Page() {
  return <ContactUsClient />;
}
