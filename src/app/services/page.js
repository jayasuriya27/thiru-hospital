import ServicesClient from "@/components/services/ServicesClient";
import "./page.css";

// Server component: metadata goes into <head>. The interactive page is in the client component.
export const metadata = {
  title: "Services | Thiru Hospital",
  description:
    "Medical services at Thiru Hospital, Salem: specialities, diagnostics, emergency care, ICU, pharmacy and more.",
};

export default function Page() {
  return <ServicesClient />;
}
