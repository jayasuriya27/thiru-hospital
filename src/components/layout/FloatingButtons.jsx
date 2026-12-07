import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";

// Fixed bottom-right on every page: blue call button above green WhatsApp button.
export default function FloatingButtons() {
  return (
    <div className="floating">
      <a href={`tel:${siteConfig.callNumber}`} className="float-btn float-call" aria-label="Call Thiru Hospital">
        <FaPhoneAlt />
      </a>
      <a href={whatsappLink(siteConfig.whatsappNumber)} className="float-btn float-wa" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <FaWhatsapp />
      </a>
    </div>
  );
}
