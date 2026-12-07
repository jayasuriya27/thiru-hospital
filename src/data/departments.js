
const femaleDoctorNames = [
  "Dr. J. Aruna",
  "Dr. S. Kiruthika",
  "Dr. R. Thenmozhi",
  "Dr. R. Padmavathi",
  "Dr. P. Naveena",
  "Dr. P. Sumathi",
  "Dr. R. Deepa",
];

const maleImage = "/images/departments/doctor-male.webp";
const femaleImage = "/images/departments/doctor-female.webp";

const departmentData = [
  {
    name: "Neuro Medicine",
    slug: "neuro-medicine",
    image: "neuro-medicine.webp",
    doctors: [
      { name: "Dr. K. Thiruvarutchelvan", qualification: "M.D. (General Medicine), D.M. (Neuro Medicine)" },
      { name: "Dr. J. Praveensingh Peter", qualification: "M.D. (General Medicine), D.M. (Neuro Medicine)" },
      { name: "Dr. S. Daniel Sweetson", qualification: "M.D. (General Medicine), D.M. (Neuro Medicine)" },
    ],
  },
  {
    name: "Neuro Surgery",
    slug: "neuro-surgery",
    image: "neuro-surgery.webp",
    doctors: [
      { name: "Dr. L. Sankar", qualification: "M.S., M.Ch. (Neuro Surgery)" },
      { name: "Dr. G. Balasubramnaiyam", qualification: "M.S., M.Ch. (Neuro Surgery)" },
    ],
  },
  {
    name: "Pediatric Surgery",
    slug: "pediatric-surgery",
    image: "pediatric-surgery.webp",
    doctors: [
      { name: "Dr. T. Senthilkumar", qualification: "M.B.B.S., D.N.B. (Pediatric Surgery)" },
      { name: "Dr. S. Iniyan", qualification: "M.B.B.S., D.N.B. (Pediatric Surgery)" },
    ],
  },
  {
    name: "General Surgery",
    slug: "general-surgery",
    image: "general-surgery.webp",
    doctors: [
      { name: "Dr. R. Saminathan", qualification: "M.S. (General Surgery), M.Ch. (Paed Surgery)" },
      { name: "Dr. K. Murugesan", qualification: "M.S. (General Surgery)" },
    ],
  },
  {
    name: "ENT & Plastic Surgery",
    slug: "ent-plastic-surgery",
    image: "ent-plastic-surgery.webp",
    doctors: [
      { name: "Dr. G. Gopalan", qualification: "M.S. (ENT), M.Ch. (Plastic Surgery)" },
      { name: "Dr. R. Karthikeyan", qualification: "M.S., M.Ch. (Plastic Surgery)" },
      { name: "Dr. Saravanakumar", qualification: "M.S. (ENT)" },
    ],
  },
  {
    name: "Urology",
    slug: "urology",
    image: "urology.webp",
    doctors: [
      { name: "Dr. B. Jayamurugan", qualification: "M.S., M.Ch. (Urology)" },
      { name: "Dr. S. Praveen Kumar", qualification: "M.S., M.Ch. (Urology)" },
    ],
  },
  {
    name: "Pulmonology",
    slug: "pulmonology",
    image: "pulmonology.webp",
    doctors: [
      { name: "Dr. P. Kalicharan", qualification: "M.D. (PUMO)" },
    ],
  },
  {
    name: "Gastro Surgery",
    slug: "gastro-surgery",
    image: "gastro-surgery.webp",
    doctors: [
      { name: "Dr. P. Dineshkumar", qualification: "M.S., M.Ch. (Gastro Surgery)" },
    ],
  },
  {
    name: "Vascular",
    slug: "vascular",
    image: "vascular.webp",
    doctors: [
      { name: "Dr. S. Karthikeyan", qualification: "M.S., D.N.B. (Vasucular Surgery)" },
    ],
  },
  {
    name: "Radiology",
    slug: "radiology",
    image: "radiology.webp",
    doctors: [
      { name: "Dr. P. Kumar", qualification: "M.D. (Radio)" },
      { name: "Dr. S. Sivarajani", qualification: "M.D. (Radio)" },
    ],
  },
  {
    name: "Dental",
    slug: "dental",
    image: "dental.webp",
    doctors: [
      { name: "Dr. J. Aruna", qualification: "M.D. (FM)" },
      { name: "Dr. S. Kiruthika", qualification: "BDS" },
    ],
  },
  {
    name: "Psychiatry",
    slug: "psychiatry",
    image: "psychiatry.webp",
    doctors: [
      { name: "Dr. S. Shankar", qualification: "M.D. (Psychiatry)" },
    ],
  },
  {
    name: "Orthopaedic",
    slug: "orthopaedic",
    image: "orthopaedic.webp",
    doctors: [
      { name: "Dr. C. Kamalanathan", qualification: "M.S. (Ortho), D.N.B." },
      { name: "Dr. T. Senthil Kumar", qualification: "M.B.B.S., D.Ortho" },
    ],
  },
  {
    name: "Ophthalmology",
    slug: "ophthalmology",
    image: "ophthalmology.webp",
    doctors: [
      { name: "Dr. R. Thenmozhi", qualification: "M.S. (Opht)" },
    ],
  },
  {
    name: "Oncology",
    slug: "oncology",
    image: "oncology.webp",
    doctors: [
      { name: "Dr. C. Jagadeesan", qualification: "M.S., M.Ch. (Oncology)" },
    ],
  },
  {
    name: "Forensic Medicine",
    slug: "forensic-medicine",
    image: "forensic-medicine.webp",
    doctors: [
      { name: "Dr. P. Sasikumar", qualification: "M.D. (FM)" },
    ],
  },
  {
    name: "Anaesthesta",
    slug: "anaesthesta",
    image: "anaesthesia.webp",
    doctors: [
      { name: "Dr. R. Saikumar", qualification: "M.B.B.S., D.A." },
    ],
  },
  {
    name: "Clinical Pathology",
    slug: "clinical-pathology",
    image: "clinical-pathology.webp",
    doctors: [
      { name: "Dr. R. Padmavathi", qualification: "M.D., D.N.B., D.C.P." },
    ],
  },
  {
    name: "Dermatology",
    slug: "dermatology",
    image: "dermatology.webp",
    doctors: [
      { name: "Dr. T. Subramaniyan", qualification: "M.D., DVL." },
    ],
  },
  {
    name: "Emergency & General Ward",
    slug: "emergency-general-ward",
    image: "emergency-general-ward.webp",
    doctors: [
      { name: "Dr. R. Saikumar", qualification: "M.B.B.S., D.A. (Anaesthesia)" },
      { name: "Dr. S. Arunbalaji", qualification: "M.S. (Gen)., DEM, FIEM, FICCM." },
      { name: "Dr. J. Kodeshwaran", qualification: "M.B.B.S." },
      { name: "Dr. P. Naveena", qualification: "M.D. (Anaesthesia)" },
    ],
  },
  {
    name: "Gynecology & Obstrics",
    slug: "gynecology-obstrics",
    image: "gynecology-obstetrics.webp",
    doctors: [
      { name: "Dr. P. Sumathi", qualification: "M.S., DGO." },
    ],
  },
  {
    name: "Microbiology",
    slug: "microbiology",
    image: "microbiology.webp",
    doctors: [
      { name: "Dr. R. Deepa", qualification: "M.D. (Micro)" },
    ],
  },
  {
    name: "Nephrology",
    slug: "nephrology",
    image: "nephrology.webp",
    doctors: [
      { name: "Dr. V. Ramkumar", qualification: "M.D., D.M. Nephro" },
    ],
  },
  {
    name: "Cardio Medicine & Cardiology",
    slug: "cardio-medicine-cardiology",
    image: "cardio-medicine.webp",
    doctors: [
      { name: "Dr. S. Saravana Babu", qualification: "M.D., D.M." },
      { name: "Dr. Karthikeyan", qualification: "M.D., D.M." },
    ],
  },
];

export const departments = departmentData.map((department) => ({
  ...department,
  doctors: department.doctors.map((doctor) => ({
    ...doctor,
    image: femaleDoctorNames.includes(doctor.name)
      ? femaleImage
      : maleImage,
  })),
}));
