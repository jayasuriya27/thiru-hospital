"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  FaArrowRight, FaAmbulance, FaBaby, FaBone, FaBrain, FaBriefcaseMedical,
  FaCapsules, FaChevronRight, FaClinicMedical, FaDna, FaHeartbeat,
  FaLungs, FaMicroscope, FaSearch, FaStethoscope,
  FaTint, FaUserMd, FaVials, FaXRay, FaTimes,
} from "react-icons/fa";
import { banners } from "@/data/banners";
import PageBannerSlider from "@/components/common/PageBannerSlider";

const groups = [
  {
    title: "Specialities",
    intro: "Comprehensive medical care across a range of core specialties.",
    icon: FaStethoscope,
    services: [
      "Anesthesiology", "Emergency Medicine", "General Medicine",
      "General Surgery", "Obstetrics and Gynaecology", "Orthopaedic Surgery",
      "Paediatrics", "Psychiatry", "Respiratory Medicine",
      "Arthroscopy surgeries", "Incisions to skin and subcutaneous tissue",
      "Incisions to the mouth", "Haemodialysis", "Separate Paediatric surgery",
      "Psychiatric Treatment",
    ],
  },
  {
    title: "Super Specialities",
    intro: "Focused specialist services for complex and advanced care needs.",
    icon: FaUserMd,
    services: [
      "Cardiology", "Critical Care", "Nephrology", "Neurology Surgery",
      "Paediatric Surgery", "Plastic and Reconstructive Surgery", "Urology",
    ],
  },
  {
    title: "Support Services",
    intro: "Additional services that support patients throughout their care journey.",
    icon: FaBriefcaseMedical,
    services: ["Ambulance", "Dietetics", "Physiotherapy"],
  },
  {
    title: "Diagnostic Services",
    intro: "Diagnostic investigations listed in the hospital's service information.",
    icon: FaXRay,
    services: ["CT Scan", "MRI - Outsourced", "PET - Outsourced", "Ultrasound", "X-Ray"],
  },
  {
    title: "Laboratory Services",
    intro: "Laboratory investigations and testing services.",
    icon: FaMicroscope,
    services: [
      "Blood Transfusion Services", "Clinical Bio-Chemistry",
      "Clinical Microbiology and Serology - Out Sourced",
      "Clinical Pathology - Out Sourced", "Cytopathology - Out Sourced",
      "Genetics - OutSourced", "Haematology", "Histopathology - Out Sourced",
    ],
  },
  {
    title: "Other Diagnostic Services",
    intro: "Additional diagnostic investigations listed by Thiru Hospital.",
    icon: FaVials,
    services: [
      "2D Echo", "EEG", "EMG", "Spirometry",
      "Tread Mill Testing - Out Sourced", "Urodynamic Studies - Out Sourced",
    ],
  },
];

const notOffered = [
  "Surgical Oncology", "Surgical Cardiology", "Ophthalmology",
  "Transplantation", "Infertility Services",
];

const care = [
  {
    id: "op-consultation",
    no: "01",
    tag: "Patient first",
    title: "OP Consultation",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85",
    paragraphs: [
      "A specialty hospital for neuro patients is Thiru Hospital. It is the only hospital where you can receive emergency care around-the-clock and consultations from the same neurologist for 12 hours a day. Every patient's complaint will be taken seriously, and each one will receive a thorough examination. From the moment a patient enters the hospital until they leave, they will all be treated with the utmost respect and care.",
      "QRS - Quick Response with a Smile - is our company's guiding principle for all patients at any time. EEG, EMG, NCS, PSG, and other neuro investigations can be carried out right away in the neuro lab next to the doctor's office after consulting with the neurologist. The report will be provided in 30 minutes, and the doctor can review it that day. Additional investigations, including blood, urine, and ECG tests, are possible. There is a full-service pharmacy on the ground floor.",
    ],
  },
  {
    id: "emergency-care",
    no: "02",
    tag: "No-delay neuro care",
    title: "Emergency Care",
    image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1100&q=85",
    paragraphs: [
      "Neurological emergencies are treated by specially trained medical staff in our emergency care room, which is available to treat all types of medical emergencies. In the majority of cases, the neurologist will be called in to treat emergency cases. Here, our guiding principle is “No-Delay Neuro Care”. The patient will undergo routine neurological and overall evaluations by a neurologist.",
      "Specially trained staff members are available around-the-clock. The unit is furnished with the tools required to handle all kinds of medical and surgical emergencies, including trauma, such as suction apparatus, nebulizers and oxygen. Patients who require hospitalisation can be admitted in rooms with options like ICU, deluxe room, private room and ward.",
    ],
  },
  {
    id: "icu-care",
    no: "03",
    tag: "Critical care",
    title: "ICU Care",
    image: "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=1100&q=85",
    paragraphs: [
      "ICU is a 10-bed unit that offers cutting-edge intensive care services to patients who have been admitted with life-threatening illnesses. The devoted staff will provide excellent care and the unit is well-equipped.",
      "To ensure that all sick patients receive treatment and procedures promptly, a team of highly effective specialists is on-site around-the-clock. The nurse-to-patient ratio is 1:1 for patients on ventilators and 1:2 for patients not on ventilators.",
      "Modern mechanical ventilators, non-invasive BIPAP machines, infusion pumps, continuous ECG and BP monitors, pulse-oximeters, hemo-dialysers and other equipment are available in this ICU. The centrally air-conditioned unit has regular infection-control procedures.",
    ],
  },
];

function ServiceCard({ name, index, group }) {
  const icons = [FaHeartbeat, FaBrain, FaStethoscope, FaBone, FaBaby, FaLungs, FaTint, FaMicroscope, FaAmbulance, FaCapsules, FaDna, FaClinicMedical];
  const Icon = icons[index % icons.length];
  return (
    <article className="th-service-card">
      <div className="th-service-card-top">
        <span className="th-service-icon"><Icon aria-hidden="true" /></span>
        <span className="th-service-index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <span className="th-service-group">{group}</span>
      <h3>{name}</h3>
    </article>
  );
}

export default function ServicesPage() {
  const [active, setActive] = useState("All Services");
  const [query, setQuery] = useState("");

  const allServices = useMemo(
    () => groups.flatMap((group) => group.services.map((name) => ({ name, group: group.title }))),
    []
  );

  const filtered = allServices.filter((item) => {
    const categoryMatch = active === "All Services" || item.group === active;
    const textMatch = `${item.name} ${item.group}`.toLowerCase().includes(query.toLowerCase().trim());
    return categoryMatch && textMatch;
  });

  const total = allServices.length;

  return (
    <div className="th-services">
      <PageBannerSlider pageTitle="Services" slides={banners.services} />

      <section className="th-intro container">
        <div className="th-intro-kicker">Scope of services</div>
        <div className="th-intro-main">
          <h2>Medical services for<br /><span>every step of care.</span></h2>
          <p>Discover the specialties, support services and investigations listed by Thiru Hospital. Use the service directory to quickly find the information you need.</p>
        </div>
        <div className="th-intro-mark">✚</div>
      </section>

      <section className="th-stats container" aria-label="Hospital service highlights">
        <div><strong>{total}+</strong><span>Listed services</span></div>
        <div><strong>06</strong><span>Service categories</span></div>
        <div><strong>24/7</strong><span>Emergency care information</span></div>
        <div><strong>10</strong><span>ICU beds</span></div>
      </section>

      <section className="th-directory" id="service-directory">
        <div className="container">
          <div className="th-section-heading">
            <div><span className="th-section-kicker">Explore our expertise</span><h2>Our Medical Services</h2><p>Browse by category or search for a specific service.</p></div>
            <span className="th-total-pill">{filtered.length} / {total} SERVICES</span>
          </div>
          <div className="th-filter-row">
            <div className="th-category-list" role="group" aria-label="Filter services by category">
              {["All Services", ...groups.map((g) => g.title)].map((category) => (
                <button key={category} type="button" onClick={() => setActive(category)} className={active === category ? "active" : ""}>{category}</button>
              ))}
            </div>
            <label className="th-search"><FaSearch /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services..." /><button type="button" onClick={() => setQuery("")} aria-label="Clear search" hidden={!query}><FaTimes /></button></label>
          </div>

          {active === "All Services" && !query ? (
            <div className="th-category-sections">
              {groups.map((group, groupIndex) => {
                const GroupIcon = group.icon;
                return (
                  <section className="th-category-block" key={group.title}>
                    <div className="th-category-heading">
                      <div className="th-category-icon"><GroupIcon /></div>
                      <div><span>0{groupIndex + 1} / SERVICE CATEGORY</span><h3>{group.title}</h3><p>{group.intro}</p></div>
                      <b>{String(group.services.length).padStart(2, "0")}</b>
                    </div>
                    <div className="th-service-grid">
                      {group.services.map((name, index) => <ServiceCard key={name} name={name} index={index} group={group.title} />)}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="th-service-grid th-filtered-grid">
              {filtered.map((item, index) => <ServiceCard key={`${item.group}-${item.name}`} name={item.name} index={index} group={item.group} />)}
              {filtered.length === 0 && <div className="th-no-results"><FaSearch /><h3>No matching services</h3><p>Try a different search term or choose another category.</p><button onClick={() => { setQuery(""); setActive("All Services"); }}>Show all services</button></div>}
            </div>
          )}
        </div>
      </section>

      <section className="th-care container">
        <div className="th-care-heading"><span className="th-section-kicker">Patient-centred care</span><h2>Care beyond consultation.</h2><p>Learn more about the patient care facilities described by Thiru Hospital.</p></div>
        {care.map((item, index) => (
          <article className={`th-care-row ${index % 2 ? "reverse" : ""}`} id={item.id} key={item.id}>
            <div className="th-care-photo"><img src={item.image} alt={`${item.title} at a hospital`} loading="lazy" /><span>{item.no}</span><small>THIRU HOSPITAL</small></div>
            <div className="th-care-content"><span className="th-section-kicker">{item.tag}</span><h3>{item.title}</h3>{item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{item.id === "emergency-care" && <a className="th-care-link" href="tel:04272555999">Call Hospital <FaArrowRight /></a>}</div>
          </article>
        ))}
      </section>

      <section className="th-not-offered">
        <div className="container th-not-inner">
          <div><span className="th-section-kicker">Service information</span><h2>Services Not Offered</h2><p>The following services are listed as not offered on the hospital's existing Services page.</p></div>
          <ul>{notOffered.map((name) => <li key={name}><span>—</span>{name}</li>)}</ul>
        </div>
      </section>

      <section className="th-contact-cta container" id="contact-services">
        <div className="th-cta-icon">✚</div>
        <div><span>Need more information?</span><h2>We are here to help.</h2><p>Contact Thiru Hospital for service-related enquiries.</p></div>
        <div className="th-cta-actions"><a href="tel:04272555999">Call 0427 2555 999</a><Link href="/contact-us">Contact Us <FaChevronRight /></Link></div>
      </section>
    </div>
  );
}