// Doctors list. Add / edit a doctor by adding one line.
// group: neuro | surgical | medical | support
// photo: put the file in /public/images/doctors/ (portrait, head & shoulders, ~600x700 jpg).
//        If the file is missing, the initials circle is shown instead.
import { FaBrain, FaProcedures, FaStethoscope, FaXRay, FaUserMd, FaBone, FaTooth, FaSyringe, FaHeartbeat, FaFlask, FaLungs, FaBaby, FaTint, FaRibbon, FaWalking } from "react-icons/fa";

export const doctorGroups = [
  { key: "all", label: "All Doctors", icon: FaUserMd },
  { key: "neuro", label: "Neuro Care", icon: FaBrain },
  { key: "surgical", label: "Surgery", icon: FaProcedures },
  { key: "medical", label: "Medicine", icon: FaStethoscope },
  { key: "support", label: "Anaesthesia & Support", icon: FaXRay },
];

// Background art for the doctor's profile panel, chosen by specialty.
// img: put the file in /public/images/specialty/ (~800x900 jpg, under 150 KB).
// If the file is missing, a gradient + big faded icon is shown instead.
export const defaultArt = { img: "", icon: FaUserMd };
export const specialtyArt = {
  "Neurology": { img: "/images/specialty/neurology.webp", icon: FaBrain },
  "Neurosurgery": { img: "/images/specialty/neurology.webp", icon: FaBrain },
  "General Medicine": { img: "/images/specialty/general-medicine.webp", icon: FaUserMd },
  "Plastic Surgery": { img: "/images/specialty/plastic-surgery.webp", icon: FaUserMd },
  "Orthopedics": { img: "/images/specialty/orthopedics.webp", icon: FaBone },
  "ENT": { img: "/images/specialty/ent.webp", icon: FaStethoscope },
  "Dentistry": { img: "/images/specialty/dentistry.webp", icon: FaTooth },
  "Anaesthesiology": { img: "/images/specialty/anaesthesiology.webp", icon: FaSyringe },
  "Cardiology": { img: "/images/specialty/cardiology.webp", icon: FaHeartbeat },
  "Nephrology": { img: "/images/specialty/nephrology.webp", icon: FaFlask },
  "Urology": { img: "/images/specialty/urology.webp", icon: FaFlask },
  "Surgical Gastroenterology": { img: "/images/specialty/gastroenterology.webp", icon: FaStethoscope },
  "Gastroenterology": { img: "/images/specialty/gastroenterology.webp", icon: FaStethoscope },
  "Radiology": { img: "/images/specialty/radiology.webp", icon: FaXRay },
  "Pulmonology": { img: "/images/specialty/pulmonology.webp", icon: FaLungs },
  "Obstetrics & Gynaecology": { img: "/images/specialty/obstetrics-gynaecology.webp", icon: FaBaby },
  "Vascular Surgery": { img: "/images/specialty/vascular-surgery.webp", icon: FaTint },
  "Surgical Oncology": { img: "/images/specialty/oncology.webp", icon: FaRibbon },
  "Physiotherapy": { img: "/images/specialty/physiotherapy.webp", icon: FaWalking },
};

export const doctors = [
  { name: "Dr. K. Thiruvarutchelvan", degree: "MD, DM (Neurology)", specialty: "Neurology", group: "neuro", reg: "49278", photo: "/images/doctors/dr-thiruvarutchelvan.webp" },
  { name: "Dr. Sankar", degree: "M.Ch (Neuro Surgery)", specialty: "Neurosurgery", group: "neuro", reg: "62121", photo: "/images/doctors/dr-sankar.webp" },
  { name: "Dr. Manikandan", degree: "MD (General Medicine)", specialty: "General Medicine", group: "medical", reg: "74403", photo: "/images/doctors/dr-manikandan.webp" },
  { name: "Dr. Gopalan", degree: "M.Ch (Plastic Surgeon)", specialty: "Plastic Surgery", group: "surgical", reg: "56048", photo: "/images/doctors/dr-gopalan-plastic.webp" },
  { name: "Dr. Kamalanathan", degree: "MS, Ortho (Orthopedic)", specialty: "Orthopedics", group: "surgical", reg: "47817", photo: "/images/doctors/dr-kamalanathan.webp" },
  { name: "Dr. Senthilkumar", degree: "D.Ortho (Orthopedic)", specialty: "Orthopedics", group: "surgical", reg: "58224", photo: "/images/doctors/dr-senthilkumar.webp" },
  { name: "Dr. Gopalan", degree: "MS (ENT)", specialty: "ENT", group: "surgical", reg: "56048", photo: "/images/doctors/dr-gopalan-ent.webp" }, // TODO: confirm reg no (same as plastic surgeon on old site)
  { name: "Dr. Aruna", degree: "MDS, FMS (Dentist)", specialty: "Dentistry", group: "support", reg: "", photo: "/images/doctors/dr-aruna.webp" },
  { name: "Dr. Saikumar", degree: "DA (Anesthesiology)", specialty: "Anaesthesiology", group: "support", reg: "49156", photo: "/images/doctors/dr-saikumar.webp" },
  { name: "Dr. Prasath", degree: "MD (Anesthesiology)", specialty: "Anaesthesiology", group: "support", reg: "", photo: "/images/doctors/dr-prasath.webp" },
  { name: "Dr. Krishnakumar", degree: "MD, DM (Cardiology)", specialty: "Cardiology", group: "medical", reg: "58817", photo: "/images/doctors/dr-krishnakumar.webp" },
  { name: "Dr. Ramkumar", degree: "MD, DM (Nephrology)", specialty: "Nephrology", group: "medical", reg: "82996", photo: "/images/doctors/dr-ramkumar.webp" },
  { name: "Dr. Jayamurugan", degree: "M.Ch (Urology)", specialty: "Urology", group: "surgical", reg: "59036", photo: "/images/doctors/dr-jayamurugan.webp" },
  { name: "Dr. Dineshkumar", degree: "M.Ch (Gastroenterology)", specialty: "Surgical Gastroenterology", group: "surgical", reg: "", photo: "/images/doctors/dr-dineshkumar.webp" },
  { name: "Dr. Karthikeyan", degree: "MD, DM (Gastroenterology)", specialty: "Gastroenterology", group: "medical", reg: "", photo: "/images/doctors/dr-karthikeyan.webp" },
  { name: "Dr. Kumar", degree: "MD (Radio Diagnosis)", specialty: "Radiology", group: "support", reg: "63898", photo: "/images/doctors/dr-kumar.webp" },
  { name: "Dr. Kalicharan", degree: "MD, DM (Pulmonology)", specialty: "Pulmonology", group: "medical", reg: "", photo: "/images/doctors/dr-kalicharan.webp" },
  { name: "Dr. Sumathi", degree: "MS, DGO (O & G)", specialty: "Obstetrics & Gynaecology", group: "surgical", reg: "", photo: "/images/doctors/dr-sumathi.webp" },
  { name: "Dr. Saravanan", degree: "MS, MCH (Vascular Surgery)", specialty: "Vascular Surgery", group: "surgical", reg: "", photo: "/images/doctors/dr-saravanan.webp" },
  { name: "Dr. Jagadeesan", degree: "MS, MCH (Oncology)", specialty: "Surgical Oncology", group: "surgical", reg: "", photo: "/images/doctors/dr-jagadeesan.webp" },
  { name: "Dr. Saravanan Nataraj", degree: "MPT (Physiotherapy)", specialty: "Physiotherapy", group: "support", reg: "2701983", photo: "/images/doctors/dr-saravanan-nataraj.webp" },
];