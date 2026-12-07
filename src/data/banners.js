// Banner slides per module (2 slides each, related to that module).
// Images: /public/images/banners/  (recommended 1920x900 jpg, under 300 KB)
//
// slide = {
//   image, eyebrow, title, accent (2nd line, mint colour), text,
//   primary:   { label, href }   -> filled button
//   secondary: { label, href }   -> outline button
//   highlight: { title, text }   -> small "+" note at bottom-left
//   card: { icon: "heart" | "doctor", label, title, text }  -> glass card on the right
// }
import { siteConfig } from "@/config/site";

const call = {
  label: `Call ${siteConfig.topBarPhone}`,
  href: `tel:${siteConfig.topBarPhone.replace(/\s/g, "")}`,
};

export const banners = {
  aboutUs: [
    {
      image: "/images/banners/about-us/banner-1.webp",
      eyebrow: "Thiru Hospital · About Us",
      title: "Unmatched healthcare",
      accent: "at an affordable cost.",
      text: "A 70-bed neuro and multi-speciality hospital in Salem, serving patients from the nearby villages and beyond with quality treatment and courteous care.",
      primary: { label: "Vision & Mission", href: "/about-us#vision-mission" },
      highlight: { title: "Wards, OTs, ICU, Lab & Pharmacy", text: "Everything under one roof" },
      card: {
        icon: "heart",
        label: "Our Commitment",
        title: "Quality treatment. Courteous care.",
        text: "Unparalleled Medicare with Unmatched Healthcare at an Affordable Cost.",
      },
    },
    {
      image: "/images/banners/about-us/banner-2.webp",
      eyebrow: "Thiru Hospital · Our Team",
      title: "Experienced doctors,",
      accent: "modern care.",
      text: "From neurology and neurosurgery to cardiology, nephrology and more, our specialists work together for every patient.",
      primary: { label: "Meet Our Doctors", href: "/about-us#our-doctors" },
      highlight: { title: "16+ Specialties", text: "Neurology to Physiotherapy" },
      card: {
        icon: "doctor",
        label: "Our Team",
        title: "Specialists you can trust.",
        text: "Richly experienced doctors, supported by caring nurses and modern equipment.",
      },
    },
  ],
  departments: [
    {
      image: "/images/banners/department/banner-1.webp",
      eyebrow: "Thiru Hospital · Departments",
      title: "Your health,",
      accent: "our priority.",
      text: "Compassionate care and trusted healthcare across 16+ specialties, all under one roof in Salem.",
      primary: { label: "Explore Departments", href: "/departments#all-departments" },
      highlight: { title: "16+ Specialties", text: "Neurology to Physiotherapy" },
      card: {
        icon: "heart",
        label: "Our Promise",
        title: "Compassionate care. Trusted healthcare.",
        text: "Every department is built around quality treatment and courteous care for you and your family.",
      },
    },
    {
      image: "/images/banners/department/banner-2.webp",
      eyebrow: "Thiru Hospital · Our Specialists",
      title: "Expert care for a",
      accent: "healthier tomorrow.",
      text: "Dedicated specialists, modern equipment and caring nurses working together for better healthcare.",
      primary: { label: "Meet Our Doctors", href: "/about-us#our-doctors" },
      highlight: { title: "Wards, OTs, ICU, Lab & Pharmacy", text: "Complete care in one place" },
      card: {
        icon: "doctor",
        label: "Our Specialists",
        title: "Dedicated specialists. Better healthcare.",
        text: "Richly experienced doctors across every department, ready to guide your treatment.",
      },
    },
  ],

  facilities: [
    {
      image: "/images/banners/facilities/banner-1.webp",
      eyebrow: "Thiru Hospital · Facilities",
      title: "Advanced diagnostics,",
      accent: "all under one roof.",
      text: "From EEG, EMG and NCS to a 24/7 multi-slice CT scan, Echo and Ultrasound, get accurate answers quickly without going from place to place.",
      primary: { label: "Explore Facilities", href: "/facilities#all-facilities" },
      highlight: { title: "24/7 CT Scan & Pharmacy", text: "Always open, every day of the year" },
      card: {
        icon: "heart",
        label: "Neuro Diagnostics",
        title: "Precise tests. Faster decisions.",
        text: "Modern imaging and neuro-electrophysiology, interpreted by experienced specialists.",
      },
    },
    {
      image: "/images/banners/facilities/banner-2.webp",
      eyebrow: "Thiru Hospital · Critical Care",
      title: "Ready for every emergency,",
      accent: "day and night.",
      text: "A 10-bed ICU, advanced ventilator support, dialysis, 100% power backup and a 24/7 emergency ambulance, so help is always minutes away.",
      primary: { label: "View Critical Care", href: "/facilities#icu" },
      highlight: { title: "10-Bed ICU · 24/7 Ambulance", text: "Stroke golden-hour ready" },
      card: {
        icon: "doctor",
        label: "Emergency Care",
        title: "Round-the-clock critical care.",
        text: "Trained intensivists, 1:1 nursing and uninterrupted life-support, every hour of every day.",
      },
    },
  ],


  services: [
    {
      image: "/images/banners/services/banner-1.webp",
      eyebrow: "Thiru Hospital · Scope of Services",
      title: "Care that puts",
      accent: "you first.",
      text: "Your friendly neighbourhood hospital. Explore our medical specialities, diagnostic services and patient care facilities.",
      primary: { label: "Explore Services", href: "/services#service-directory" },
      highlight: { title: "QRS: Quick Response with a Smile", text: "Our guiding principle for patient care" },
      card: {
        icon: "heart",
        label: "Our Commitment",
        title: "Compassionate care. Timely attention.",
        text: "Focused on respectful, attentive care for every patient.",
      },
    },
    {
      image: "/images/banners/services/banner-2.webp",
      eyebrow: "Thiru Hospital · Patient Care",
      title: "Expert care for",
      accent: "better health.",
      text: "From consultation to critical care, our team supports every step of your healthcare journey.",
      primary: { label: "Emergency Care", href: "/services#emergency-care" },
      highlight: { title: "10-Bed ICU · 24/7 Emergency", text: "Care around the clock" },
      card: {
        icon: "doctor",
        label: "Our Team",
        title: "Expert medical team.",
        text: "Specialists and trained nurses available around the clock.",
      },
    },
  ],


  insurance: [
    {
      image: "/images/banners/insurance/banner-1.webp",
      eyebrow: "Thiru Hospital · Insurance",
      title: "Treatment first.",
      accent: "Paperwork handled by us.",
      text: "We work with insurance companies, TPAs and government health schemes so eligible patients can be treated without paying the covered amount up front.",
      primary: { label: "Insurance Partners", href: "/insurance#partners" },
      secondary: { label: "Cashless Process", href: "/insurance#process" },
      highlight: { title: "Dedicated insurance desk", text: "From approval request to discharge" },
      card: {
        icon: "heart",
        label: "Cashless Care",
        title: "Focus on recovery, not bills.",
        text: "Our team checks your cover and sends the approval request for you.",
      },
    },
    {
      image: "/images/banners/insurance/banner-2.webp",
      eyebrow: "Thiru Hospital · Cashless Process",
      title: "Simple steps from",
      accent: "arrival to discharge.",
      text: "Know how cashless treatment works and which documents to bring, so admission goes smoothly.",
      primary: { label: "Documents", href: "/insurance#documents" },
      highlight: { title: "Documents checklist", text: "Bring these for a faster approval" },
      card: {
        icon: "doctor",
        label: "Insurance Desk",
        title: "We keep you informed.",
        text: "Updates at every stage, so you always know where your claim stands.",
      },
    },
  ],

  // Add this block inside `export const banners = { ... }` in src/data/banners.js
  // (after `insurance: [ ... ],`)

  gallery: [
    {
      image: "/images/banners/gallery/banner-1.webp",
      eyebrow: "Thiru Hospital · Gallery",
      title: "Moments that reflect",
      accent: "our care and commitment.",
      text: "Take a look at our wards, operation theatres, departments and the people who make Thiru Hospital a trusted name in Salem.",
      primary: { label: "Explore Gallery", href: "/gallery#gallery-top" },
      highlight: { title: "Facilities, OPD, OT & Pharmacy", text: "See our hospital up close" },
      card: {
        icon: "heart",
        label: "Our Hospital",
        title: "Care you can see.",
        text: "Modern clinical facilities and a team that treats every patient with respect.",
      },
    },
    {
      image: "/images/banners/gallery/banner-2.webp",
      eyebrow: "Thiru Hospital · Events",
      title: "Serving the community,",
      accent: "one event at a time.",
      text: "Health camps, awareness programmes and celebrations from 2024–2025 that reflect our service to society.",
      primary: { label: "View Events", href: "/gallery#events" },
      highlight: { title: "Events 2024–2025", text: "Photos and highlight videos" },
      card: {
        icon: "doctor",
        label: "Community Care",
        title: "Healthcare beyond the hospital.",
        text: "Our doctors and staff reaching out to the people we serve.",
      },
    },
  ],
};