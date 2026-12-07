import { siteConfig } from "@/config/site";

// ============================================================
//  HOME PAGE CONTENT  -  edit this file to change the home page
//  Images live in public/images/home/
// ============================================================

// ---------- Hero banner (auto-scrolling slider) ----------
// Slides play in order and loop: slide 1 = video, slide 2 = picture.
// type "video": plays once, then moves to the next slide when it ends (maxSeconds = safety limit).
// type "image": stays for `seconds`, then moves on.
// Add / remove / reorder slides freely. Files: videos -> public/videos/, pictures -> public/images/home/
export const heroSlides = [
  {
    type: "video",
    src: "/videos/hero.mp4",
    poster: "/images/home/hero-poster.webp",
    alt: "Thiru Neuro & Multi Speciality Hospital video banner",
    maxSeconds: 30,
    title: "Neuro care when every minute counts",
    text: "24-hour emergency and trauma care with specialist neurologists and neurosurgeons in Ammapet, Salem.",
  },
  {
    type: "image",
    image: "/images/home/hero-2.webp",
    alt: "Doctor choosing a hospital icon on a touch screen",
    seconds: 5,
    title: "Multi speciality care under one roof",
    text: "Neurology, neuro surgery, pediatric surgery and more, with 50+ specialist doctors.",
  },
  {
    type: "image",
    image: "/images/home/hero-3.webp",
    alt: "Stethoscope resting on a desk in front of a laptop",
    seconds: 5,
    title: "Protocol-based stroke treatment",
    text: "Rapid clot-busting treatment for patients who reach us in the golden period.",
  },
];

// ---------- Blue info strip ----------
// icon: clock | kit | doctor
export const infoItems = [
  { icon: "clock", title: "24 Hours", text: "Emergency & Trauma Care" },
  { icon: "kit", title: siteConfig.phones[0], text: "For Emergency Care", href: `tel:${siteConfig.callNumber}` },
  { icon: "doctor", title: siteConfig.phones[0], text: "For OP Appointment", href: `tel:${siteConfig.callNumber}` },
];

// ---------- At a glance ----------
export const glance = {
  eyebrow: "At a glance",
  titleBold: "Best in class",
  titleLight: "neurology treatment",
  lead: "Thiru Acute Neurology Treatment is a comprehensive protocol-based treatment facility.",
  paragraphs: [
    "For patients who come to us during the \u201CGolden Period,\u201D or within 4-6 hours of the stroke. To lessen the harm brought on by the blocked blood vessels in the brain, intravenous thrombolysis, intra-arterial thrombolysis, or mechanical evacuation of the clot are performed.",
    "We have the necessary medical infrastructure and equipment. With your help, we are sure to provide patients with neuro problems with the highest calibre of medical care.",
  ],
  // short check-list shown under the first paragraph (delete the line to hide it)
  highlights: ["Intravenous thrombolysis", "Intra-arterial thrombolysis", "Mechanical evacuation of the clot"],
  button: { label: "Read more", href: "/about-us" },
  // first 2 images = left column, last 2 = right column (right column is shifted down)
  images: [
    { src: "/images/home/glance-1.webp", alt: "CT scan of a patient" },
    { src: "/images/home/glance-3.webp", alt: "Brain MRI scans" },
    { src: "/images/home/glance-2.webp", alt: "Doctor holding a brain illustration" },
    { src: "/images/home/glance-4.webp", alt: "Human nervous system" },
  ],
};

// ---------- Stats strip (orange) ----------
// icon: heart | cross | brain
export const stats = [
  { icon: "heart", value: "50+", label: "Specialist Doctors" },
  { icon: "cross", value: "1000+", label: "Surgeries" },
  { icon: "brain", value: "10000+", label: "Satisfied Patients" },
];

// ---------- Departments carousel ----------
export const departments = {
  title: "Our departments",
  subtitle: "Patient-centered care",
  items: [
    { name: "Neuro Medicine", image: "/images/home/dept-neuro-medicine.webp", href: "/departments" },
    { name: "Neuro Surgery", image: "/images/home/dept-neuro-surgery.webp", href: "/departments" },
    { name: "Pediatric Surgery", image: "/images/home/dept-pediatric-surgery.webp", href: "/departments" },
  ],
};

// ---------- Doctors timing carousel ----------
export const timings = {
  title: "Doctors timing",
  items: [
    { image: "/images/home/timing-1.webp", alt: "Gastroenterology doctor timing" },
    { image: "/images/home/timing-2.webp", alt: "Plastic surgery doctor timing" },
    { image: "/images/home/timing-3.webp", alt: "Pulmonology doctor timing" },
  ],
};

// ---------- Video + quotes ----------
// VIDEO (plays automatically, silent, loops). Put the file in public/videos/ and a first-frame picture in public/images/home/.
// To use a YouTube video instead, set src to "" and paste the embed link in embedUrl.
export const videoBlock = {
  src: "/videos/doctor-scan.mp4",
  poster: "/images/home/video-poster.webp",
  alt: "Doctor reviewing brain scan films at Thiru Neuro & Multi Speciality Hospital",
  // Only used when src is empty, e.g. "https://www.youtube.com/embed/VIDEO_ID"
  embedUrl: "",
  thumbnail: "/images/home/video-thumb.webp",
  quotes: [
    { text: "\u201CDoctor, your devotion and care bring healing, comfort and hope.\u201D", by: "Unknown" },
    { text: "\u201CThe good physician treats the disease; the great physician treats the patient with the disease.\u201D", by: "William Osler" },
    { text: "\u201CWherever the art of Medicine is loved, there is also a love of Humanity.\u201D", by: "Hippocrates" },
  ],
};

// ---------- Closing call-to-action band ----------
export const cta = {
  title: "Need to see a specialist?",
  text: "Call us to book an OP appointment. Our emergency and trauma team is available 24 hours.",
  primary: { label: `Call ${siteConfig.phones[0]}`, href: `tel:${siteConfig.callNumber}` },
  secondary: { label: "View departments", href: "/departments" },
};
