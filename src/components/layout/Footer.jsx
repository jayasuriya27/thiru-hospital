import Link from "next/link";
import Image from "next/image";
import { FaYoutube, FaInstagram, FaLinkedinIn, FaFacebookF, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaChevronRight, FaHeartbeat, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { siteConfig } from "@/config/site";

const socials = [
  ["facebook", FaFacebookF], ["youtube", FaYoutube], ["linkedin", FaLinkedinIn], ["instagram", FaInstagram],
  ["twitter", FaXTwitter], ["pinterest", FaPinterestP],
];
const quickLinks = [
  ["Home", "/"], ["About Us", "/about-us"], ["Departments", "/departments"], ["Facilities", "/facilities"], ["Services", "/services"],
];
const patientLinks = [
  ["Appointment / Contact", "/contact-us"], ["Insurance", "/insurance"], ["Gallery", "/gallery"],
];

export default function Footer() {
  return (
    <footer className="th-footer">
      <div className="th-footer-grid">
        <section className="th-footer-about">
          <Link href="/" className="th-footer-brand">THIRU <span>HOSPITAL</span></Link>
          <p className="th-footer-tag">NEURO &amp; MULTI SPECIALITY HOSPITAL</p>
          <p className="th-footer-description">{siteConfig.about}</p>
          <div className="th-footer-social">
            {socials.map(([key, Icon]) => <a key={key} href={siteConfig.social[key]} aria-label={key} target="_blank" rel="noreferrer"><Icon /></a>)}
          </div>
        </section>
        <section>
          <h3 className="th-footer-title">Quick Links</h3>
          <ul className="th-footer-links">{quickLinks.map(([label, href]) => <li key={href}><Link href={href}><FaChevronRight />{label}</Link></li>)}</ul>
        </section>
        <section>
          <h3 className="th-footer-title">Patient Resources</h3>
          <ul className="th-footer-links">{patientLinks.map(([label, href]) => <li key={href}><Link href={href}><FaChevronRight />{label}</Link></li>)}</ul>
        </section>
        <section>
          <h3 className="th-footer-title">Contact Information</h3>
          <ul className="th-footer-contact">
            <li><FaMapMarkerAlt /><span>{siteConfig.address.map((line) => <span key={line}>{line}<br /></span>)}</span></li>
            <li><FaPhoneAlt /><a href={`tel:${siteConfig.callNumber}`}>{siteConfig.phones[0]}<br />{siteConfig.phones[1]}</a></li>
            <li><FaEnvelope /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          </ul>
          <div className="th-footer-qr">
            <Image src="/images/qr-code.webp" alt="Scan QR code to visit Thiru Hospital website" width={104} height={104} />
            <div><strong>Scan to Visit</strong><span>Open our hospital website on your phone</span></div>
          </div>
        </section>
      </div>
      <div className="th-footer-bottom">
        <p>© {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.</p>
        <p className="th-footer-priority">Your Health... Our Priority... <FaHeartbeat /></p>
      </div>
    </footer>
  );
}
