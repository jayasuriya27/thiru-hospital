// All About Us content lives here. Edit text here, not inside the components.
// Images go in /public/images/about/ . If a file is missing, a gradient + icon is shown.
import {
  FaBed, FaFlask, FaProcedures, FaHeartbeat, FaBrain, FaUserMd, FaBone, FaBaby, FaAmbulance,
  FaStethoscope, FaRibbon, FaTint, FaWalking, FaCommentMedical, FaXRay, FaNotesMedical,
  FaEye, FaHandHoldingHeart, FaShieldAlt,
} from "react-icons/fa";

export const stats = [
  { value: "70", label: "Beds" },
  { value: "25,500", label: "Sq. ft." },
  { value: "2", label: "Operation theatres" },
  { value: "1:3", label: "Nurse-patient ratio" },
  { value: "16+", label: "Specialties" },
];

export const glance = {
  eyebrow: "At a glance",
  title: "About Hospital",
  items: [
    {
      label: "Our Hospital",
      text: "The hospital spans an area of 25,500 sq. ft. and has a bed capacity of 70. It offers a variety of accommodations including single, twin, deluxe, and general wards to suit the needs of all types of patients. Nursing care is provided at a 1:3 nurse-to-patient ratio, and regular ward rounds are conducted every morning by consultants.",
      image: { src: "/images/about/about-1.webp", alt: "Patient care at Thiru Hospital", icon: FaBed },
    },
    {
      label: "Laboratory & Pharmacy",
      text: "The hospital has an in-house laboratory where the majority of investigations are carried out. It also has an in-house pharmacy to meet the prescription needs of both hospital doctors and visiting consultants.",
      image: { src: "/images/about/about-2.webp", alt: "In-house laboratory and scans", icon: FaFlask },
    },
    {
      label: "Operation Theatres",
      text: "There are two well-equipped, ultra-modern operation theatres featuring laminar airflow, HEPA filters, C-Arm, laparoscope, endoscope, microscope, and other advanced surgical equipment.",
      image: { src: "/images/about/about-3.webp", alt: "Modern operation theatre", icon: FaProcedures },
    },
    {
      label: "Intensive Care Unit",
      text: "An Intensive Care Unit (ICU) is available with complete infrastructure to support critical care needs.",
      image: { src: "/images/about/about-4.webp", alt: "Intensive care unit", icon: FaHeartbeat },
    },
  ],
};

export const leadership = {
  heading: "Dr.Thiru Neuro & Multi Speciality Hospital Pvt Ltd is headed by",
  text:
    "Dr. K. Thiruvarutchelvan, MD, DM (Neuro) has vast experience in all Neurological cases. He had held a key position in Government Hospital, Salem and participated in the management of 70 bedded hospital before he started this hospital. He has been teaching junior doctors and Staff Nurses.",
  people: [
    { role: "Chairman", name: "Dr. K. Thiruvarutchelvan", sub: "MD, DM (Neuro)", src: "/images/about/chairman.webp" },
    { role: "Managing Director", name: "", sub: "", src: "/images/about/managing-director.webp" },
  ],
};

export const purpose = {
  tagline: "Unparalleled Medicare with Unmatched Healthcare at an Affordable Cost.",
  text: "The hospital is surrounded by several small villages within a 5–10 km radius. It serves patients from",
  areas: ["Ayothiyapattinam", "Valasayur", "Veeranam", "Ammapet", "Valappady", "Attur", "Kallakurichi", "and nearby areas"],
};

export const specialties = {
  image: { src: "/images/about/specialities.webp", alt: "Doctors at Thiru Hospital", icon: FaUserMd },
  intro: "Dr.Thiru Neuro & Multi Speciality Hospital Pvt Ltd is a multi-speciality hospital with all the important and essential branches of medicine. To name a few, it provides quality treatment in",
  items: [
    { name: "Neurology", icon: FaBrain },
    { name: "Neurosurgery", icon: FaBrain },
    { name: "General Surgery", icon: FaProcedures },
    { name: "Surgical Gastroenterology", icon: FaStethoscope },
    { name: "Cardiology", icon: FaHeartbeat },
    { name: "General Medicine", icon: FaUserMd },
    { name: "Paediatric Surgery", icon: FaBaby },
    { name: "Orthopedic Surgeries", icon: FaBone },
    { name: "Genito Urinary Surgery Cases", icon: FaNotesMedical },
    { name: "Plastic Surgery", icon: FaUserMd },
    { name: "Vascular Surgeries", icon: FaTint },
    { name: "Surgical Oncology", icon: FaRibbon },
    { name: "Nephrology", icon: FaFlask },
    { name: "Accident and Emergency Care", icon: FaAmbulance },
    { name: "Psychiatric Treatment", icon: FaCommentMedical },
    { name: "Physiotherapy", icon: FaWalking },
  ],
  closing: [
    "The above mentioned departments are taken care of not only by qualified Medical personnel but by richly experienced doctors.",
    "This was made possible by quality treatment, courteous care coupled with economy. Dr.Thiru Neuro & Multi Speciality Hospital Pvt Ltd has gained confidence and faith level of patients from all walk of life and it has increased and established as a quality hospital. Patients refer other patients to our hospital.",
  ],
};

export const vmq = [
  {
    key: "vision", title: "Our Vision", src: "/images/about/vision.webp", icon: FaEye,
    text: "To provide state of the art quality health care at affordable cost. To promote a healthy community.",
  },
  {
    key: "mission", title: "Our Mission", src: "/images/about/mission.webp", icon: FaHandHoldingHeart,
    text: "To provide an environment where everyone is valued and respected. To provide an opportunity to the work force.",
  },
  {
    key: "quality", title: "Quality Objectives", src: "/images/about/quality.webp", icon: FaShieldAlt,
    text: "To practice a patient-centered approach that prioritizes individual needs and expectations. To establish and maintain the highest standards of safety for both patients and healthcare personnel. To continuously assess and improve our performance in order to achieve optimal patient care.",
  },
];

export const quotes = [
  { text: "Doctor: Your devotion and care bring healing, comfort and hope.", author: "Unknown" },
  { text: "Wherever the art of Medicine is loved, there is also a love of Humanity.", author: "Hippocrates" },
  { text: "The good physician treats the disease; the great physician treats the patient with the disease.", author: "" },
  { text: "The first duty of the physician is to educate the masses not to take medicine.", author: "" },
];