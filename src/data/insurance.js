
import { siteConfig } from "@/config/site";

// ============================================================
//  INSURANCE PAGE CONTENT  -  edit this file to change the page
//  LOGOS: put the image in public/images/partners/ and add  logo: "/images/partners/xxx.webp"
//         (no logo = the coloured initials badge is shown instead)
//  Only partners that have a logo are listed. To add one: save the image in
//  public/images/partners/ and add a new line below.
// ============================================================

export const partnerTabs = ["All", "Private insurers", "Government schemes"];

export const partners = [
  { name: "Star Health", logo: "/images/partners/star-health.webp", short: "SH", type: "Private insurers" },
  { name: "SBI General", logo: "/images/partners/sbi-general.webp", short: "SG", type: "Private insurers" },
  { name: "Tata AIG", logo: "/images/partners/tata-aig.webp", short: "TA", type: "Private insurers" },
  { name: "New India Assurance", logo: "/images/partners/new-india-assurance.webp", short: "NI", type: "Private insurers" },
  { name: "Apollo Munich", logo: "/images/partners/apollo-munich.webp", short: "AM", type: "Private insurers" },
  { name: "Chola MS General Insurance", logo: "/images/partners/chola-ms.webp", short: "CM", type: "Private insurers" },
  { name: "Universal Sompo", logo: "/images/partners/universal-sompo.webp", short: "US", type: "Private insurers" },
  { name: "Asia Medical Assistance", logo: "/images/partners/asia-medical.webp", short: "AM", type: "Private insurers" },
  { name: "MDIndia", logo: "/images/partners/mdindia.webp", short: "MD", type: "Private insurers" },
  { name: "Raksha TPA", logo: "/images/partners/raksha-tpa.webp", short: "RT", type: "Private insurers" },
  { name: "Sri Gokulam Health Services TPA", logo: "/images/partners/sri-gokulam.webp", short: "SG", type: "Private insurers" },
  { name: "E-Meditek TPA", logo: "/images/partners/e-meditek.webp", short: "EM", type: "Private insurers" },
  { name: "Vidal Health", logo: "/images/partners/vidal-health.webp", short: "VH", type: "Private insurers" },
  { name: "CMCHIS (Tamil Nadu)", logo: "/images/partners/cmchis.webp", short: "CM", type: "Government schemes" },
  { name: "Ayushman Bharat PM-JAY", logo: "/images/partners/ayushman-bharat.webp", short: "AB", type: "Government schemes" },
  { name: "ECHS (Ex-servicemen)", logo: "/images/partners/echs.webp", short: "EC", type: "Government schemes" },
  { name: "CGHS", logo: "/images/partners/cghs.webp", short: "CG", type: "Government schemes" },
  { name: "ESI", logo: "/images/partners/esi.webp", short: "ES", type: "Government schemes" },
];

export const benefits = [
  { icon: "shield", title: "Cashless treatment", text: "Get admitted and treated without paying the covered amount at the counter." },
  { icon: "desk", title: "Dedicated insurance desk", text: "One team handles your forms, approvals and follow-ups with the insurer." },
  { icon: "bolt", title: "Quick pre-authorisation", text: "We send your approval request as soon as the doctor advises admission." },
  { icon: "bill", title: "Clear, itemised billing", text: "You see what the insurer pays and what is payable by you before discharge." },
];

export const steps = [
  { title: "Meet the insurance desk", text: "Tell us your insurer or scheme when you arrive or before a planned admission." },
  { title: "Share your documents", text: "Submit your insurance card, photo ID and the doctor's admission advice." },
  { title: "Pre-authorisation request", text: "We send the treatment estimate to your insurer or TPA for approval." },
  { title: "Approval and admission", text: "Once the insurer approves, treatment continues on a cashless basis." },
  { title: "Discharge and settlement", text: "The insurer pays the hospital directly. You only pay non-covered items, if any." },
];

export const documents = [
  { id: "card", label: "Health insurance card or e-card", hint: "Physical card or the PDF/screenshot on your phone" },
  { id: "policy", label: "Policy number and TPA / member ID", hint: "Printed on the card and policy document" },
  { id: "photo", label: "Government photo ID", hint: "Aadhaar, voter ID, driving licence or passport" },
  { id: "advice", label: "Doctor's admission advice", hint: "Our doctor will provide this at the time of admission" },
  { id: "reports", label: "Previous medical reports", hint: "Scans, lab reports and earlier prescriptions" },
  { id: "scheme", label: "Scheme card (government schemes only)", hint: "CMCHIS / Ayushman card or equivalent" },
];

// ---------- Banner slides (Insurance page) ----------
export const bannerSlides = [
  {
    bg: "linear-gradient(100deg, #e6f1ff 0%, #d6e8ff 40%, #bfdbff 75%)",
    eyebrow: "Thiru Neuro & Multi Speciality Hospital",
    title: "Cashless treatment with your health insurance",
    text: "Our insurance desk checks your cover, sends the approval request and keeps you updated until discharge.",
    image: "/images/banners/insurance-1-art.webp",
    alt: "Cashless treatment with your health insurance",
  },
  {
    bg: "linear-gradient(100deg, #f5f8ff 0%, #e8f0ff 100%)",
    eyebrow: "Claim support",
    title: "Help with claims from admission to discharge",
    text: "Bring your insurance card and photo ID. We handle the forms and follow-up with your insurer or TPA.",
    image: "/images/banners/insurance-2.webp",
    alt: "Help with claims from admission to discharge",
  },
];