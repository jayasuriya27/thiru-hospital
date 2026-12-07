'use client';

import React, { useState } from 'react';
import {
  Activity,
  Ambulance,
  ArrowUpRight,
  BedDouble,
  CheckCircle2,
  Clock,
  Cpu,
  Droplets,
  HeartPulse,
  Layers,
  Microscope,
  Pill,
  Radio,
  Scan,
  ShieldCheck,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { banners } from '@/data/banners';
import PageBannerSlider from '@/components/common/PageBannerSlider';

const FALLBACK_IMAGE = '/images/facilities/banner-1.webp';

const FACILITIES = [
  {
    id: 'eeg',
    name: 'EEG',
    fullName: 'Electroencephalography (EEG)',
    tag: '24-Channel Digital',
    image: '/images/facilities/eeg.webp',
    icon: Activity,
    description:
      'High-precision digital brainwave recording for evaluating epilepsy, seizure disorders, sleep disturbances, and unexplained blackouts.',
    highlights: [
      'Routine & sleep-deprived EEG protocols',
      'Artifact-free digital waveform mapping',
      'Interpreted by senior Neurologists',
    ],
  },
  {
    id: 'emg',
    name: 'EMG',
    fullName: 'Electromyography (EMG)',
    tag: 'Neuromuscular Lab',
    image: '/images/facilities/emg.webp',
    icon: Zap,
    description:
      'Targeted electrical assessment of skeletal muscles and motor neurons to diagnose nerve compression, myopathy, and neuromuscular weakness.',
    highlights: [
      'Fine-needle motor unit potential analysis',
      'Pinpoints cervical & lumbar radiculopathy',
      'Performed under strict sterile protocols',
    ],
  },
  {
    id: 'c-arm',
    name: 'C-Arm',
    fullName: 'Mobile C-Arm Fluoroscopy',
    tag: 'Live Surgical X-Ray',
    image: '/images/facilities/c-arm.webp',
    icon: Scan,
    description:
      'Real-time intraoperative fluoroscopic imaging enabling pinpoint accuracy during orthopaedic, spine, and neuro-interventional procedures.',
    highlights: [
      'High-definition real-time surgical guidance',
      'Low-dose pulsed radiation control',
      'Supports minimally invasive procedures',
    ],
  },
  {
    id: 'laparoscopy',
    name: 'Laparoscopy',
    fullName: 'Minimally Invasive Laparoscopy',
    tag: 'HD Keyhole Suite',
    image: '/images/facilities/laparoscopy.webp',
    icon: Microscope,
    description:
      'Advanced keyhole surgical suite equipped with high-definition optical cameras for faster recovery, minimal scarring, and shorter hospital stays.',
    highlights: [
      'HD endoscopic visualization system',
      'Reduced post-operative pain & recovery time',
      'Dedicated laminar-airflow theatre',
    ],
  },
  {
    id: 'pharmacy',
    name: '24 Hrs Pharmacy',
    fullName: '24/7 In-House Hospital Pharmacy',
    tag: 'Round-the-Clock',
    image: '/images/facilities/pharmacy.webp',
    icon: Pill,
    description:
      'Fully stocked round-the-clock pharmacy dispensing genuine neuro, cardiac, critical-care, and general medications with cold-chain storage.',
    highlights: [
      'Open 24 hours a day, 365 days a year',
      'Temperature-monitored insulin & vaccine storage',
      'Immediate availability of emergency drugs',
    ],
  },
  {
    id: 'ct-xray',
    name: 'CT X-ray',
    fullName: 'Digital X-Ray & Radiographic Imaging',
    tag: 'Low-Dose Digital',
    image: '/images/facilities/ct-xray.webp',
    icon: Layers,
    description:
      'High-clarity digital radiography delivering rapid chest, spine, skull, and skeletal imaging with minimal radiation exposure.',
    highlights: [
      'Instant high-contrast digital film output',
      'Bedside portable X-ray for ICU patients',
      'Quick reporting for trauma & OPD cases',
    ],
  },
  {
    id: 'ultrasound',
    name: 'Ultrasound',
    fullName: 'High-Resolution Ultrasound & Doppler',
    tag: 'Colour Doppler',
    image: '/images/facilities/ultrasound.webp',
    icon: Radio,
    description:
      'Non-invasive abdominal, pelvic, obstetric, and carotid/peripheral vascular Colour Doppler sonography with real-time blood flow analysis.',
    highlights: [
      'Carotid & peripheral arterial/venous Doppler',
      'Abdominal, renal & soft-tissue scans',
      'Zero-radiation safe diagnostic imaging',
    ],
  },
  {
    id: 'echo',
    name: 'Echo',
    fullName: '2D Echocardiography (Echo)',
    tag: 'Cardiac Ultrasound',
    image: '/images/facilities/echo.webp',
    icon: HeartPulse,
    description:
      'Comprehensive cardiac ultrasound imaging to evaluate heart chamber pumping efficiency, valve function, and stroke-related cardioembolic sources.',
    highlights: [
      '2D Echo with Colour Flow & Tissue Doppler',
      'Essential cardiac workup for stroke patients',
      'Bedside Echo support for ICU admissions',
    ],
  },
  {
    id: 'ncs',
    name: 'NCS',
    fullName: 'Nerve Conduction Study (NCS)',
    tag: 'Neuro-Electrophysiology',
    image: '/images/facilities/ncs.webp',
    icon: Cpu,
    description:
      'Diagnostic nerve velocity testing to detect peripheral neuropathy, carpal tunnel syndrome, diabetic nerve damage, and Guillain-Barre syndrome.',
    highlights: [
      'Motor & sensory nerve velocity measurement',
      'Accurate localization of nerve entrapment',
      'Non-invasive surface electrode protocol',
    ],
  },
  {
    id: 'ct-scan',
    name: 'CT Scan',
    fullName: 'Multi-Slice Helical CT Scan',
    tag: '24/7 Emergency Scan',
    image: '/images/facilities/ct-scan.webp',
    icon: Scan,
    description:
      'Rapid cross-sectional brain, spine, chest, and abdomen CT imaging essential for emergency stroke triage, head trauma, and precision diagnosis.',
    highlights: [
      'Rapid brain CT for acute stroke window care',
      '3D bone & vascular reconstruction capability',
      'Available 24/7 for emergency trauma cases',
    ],
  },
  {
    id: 'dialysis',
    name: 'Dialysis',
    fullName: 'Dedicated Haemodialysis Unit',
    tag: 'RO Purified Water',
    image: '/images/facilities/dialysis.webp',
    icon: Droplets,
    description:
      'Comfortable, infection-controlled haemodialysis unit equipped with modern volumetric dialysis machines, RO water plant, and continuous cardiac monitoring.',
    highlights: [
      'Medical-grade double-stage RO water purification',
      'Dedicated isolation & routine dialysis stations',
      'Supervised by trained dialysis technicians',
    ],
  },
  {
    id: 'icu',
    name: 'ICU-10 Beds',
    fullName: '10-Bedded Intensive Care Unit (ICU)',
    tag: '24/7 Neuro & Critical Care',
    image: '/images/facilities/icu.webp',
    icon: BedDouble,
    description:
      'Fully equipped 10-bed Neuro and Multi-Speciality Intensive Care Unit featuring central multipara telemetry, infusion pumps, and 1:1 critical nursing.',
    highlights: [
      'Centralized 24/7 hemodynamic & ECG telemetry',
      'Dedicated neuro-stroke & post-op critical beds',
      'Round-the-clock intensivist & nursing coverage',
    ],
  },
  {
    id: 'ventilation',
    name: 'Fully Equipped Ventilation',
    fullName: 'Advanced Mechanical Ventilation Support',
    tag: 'ICU Life Support',
    image: '/images/facilities/ventilation.webp',
    icon: Wind,
    description:
      'Microprocessor-controlled invasive and non-invasive ICU ventilators providing precise respiratory support for acute respiratory failure and neuro-critical care.',
    highlights: [
      'Adult & paediatric invasive / BiPAP modes',
      'Continuous pulse oximetry & ABG monitoring',
      'Central piped medical oxygen & vacuum',
    ],
  },
  {
    id: 'power-backup',
    name: 'Power Backup',
    fullName: '100% Uninterrupted Hospital Power Backup',
    tag: 'Zero-Downtime Grid',
    image: '/images/facilities/power-backup.webp',
    icon: ShieldCheck,
    description:
      'Heavy-duty silent DG generator sets paired with online medical-grade UPS systems ensuring zero power interruption to ICU, OT, ventilators, and CT diagnostics.',
    highlights: [
      'Automatic mains-failure switchover in seconds',
      'Dedicated online UPS for life-support equipment',
      '24/7 electrical maintenance & load monitoring',
    ],
  },
  {
    id: 'ambulance',
    name: 'Ambulance Facility',
    fullName: 'Thiru Hospital 24/7 Emergency Ambulance',
    tag: '24/7 Emergency',
    isCustomThiruAmbulance: true,
    image: '/images/facilities/ambulance.webp',
    icon: Ambulance,
    description:
      'Rapid-response Thiru Hospital ambulance stationed at Salem with onboard oxygen cylinders, suction apparatus, cardiac monitor, and trained emergency paramedics.',
    highlights: [
      'Direct 24/7 emergency dispatch: 0427 2555 999',
      'Onboard oxygen, stretcher & defibrillator support',
      'Fast inter-hospital & stroke golden-hour transfer',
    ],
  },
];

function ThiruAmbulanceVisual({ onError }) {
  return (
    <div className="amb-wrap">
      <img
        src="/images/facilities/ambulance.webp"
        alt="Thiru Hospital Salem 24/7 Emergency Ambulance"
        onError={onError}
        className="amb-img"
      />
      <div className="fac-media-gradient" />

      <div className="amb-badge">
        <span className="amb-dot" />
        <span>24/7 Emergency</span>
      </div>

      <div className="amb-plate">
        <div className="amb-plate-row">
          <div>
            <p className="amb-brand">Thiru Hospital</p>
            <p className="amb-sub">Neuro &amp; Multi Speciality • Salem</p>
          </div>
          <div className="amb-hotline">
            <p className="amb-hotline-top">Ambulance</p>
            {/* Number made consistent with the highlights above. Change if 108 is the right one. */}
            <p className="amb-hotline-num">0427 2555 999</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FacilitiesPage() {
  const [selectedFacility, setSelectedFacility] = useState(null);

  const handleImageError = (e) => {
    if (!e.currentTarget.src.endsWith(FALLBACK_IMAGE)) {
      e.currentTarget.src = FALLBACK_IMAGE;
    }
  };

  return (
    <>
      <PageBannerSlider pageTitle="Facilities" slides={banners.facilities} />

      <main className="fac-main">
        {/* FACILITIES CARDS GRID — 4 DESKTOP / 2 TABLET / 1 MOBILE */}
        <section className="fac-section" id="all-facilities">
          <div className="fac-grid">
            {FACILITIES.map((facility, index) => {
              const IconComponent = facility.icon;
              return (
                <article
                  key={facility.id}
                  id={facility.id}
                  onClick={() => setSelectedFacility(facility)}
                  className="fac-card"
                >
                  <div className="fac-media">
                    {facility.isCustomThiruAmbulance ? (
                      <ThiruAmbulanceVisual onError={handleImageError} />
                    ) : (
                      <>
                        <img
                          src={facility.image}
                          alt={facility.name}
                          loading="lazy"
                          onError={handleImageError}
                          className="fac-card-img"
                        />
                        <div className="fac-media-gradient" />
                        <span className="fac-tag">{facility.tag}</span>
                      </>
                    )}

                    <span className="fac-num">{String(index + 1).padStart(2, '0')}</span>
                  </div>

                  <div className="fac-body">
                    <div>
                      <div className="fac-card-top">
                        <div className="fac-card-title-group">
                          <div className="fac-icon-box">
                            <IconComponent size={20} />
                          </div>
                          <h2 className="fac-card-title">{facility.name}</h2>
                        </div>

                        <span className="fac-arrow-btn">
                          <ArrowUpRight size={16} />
                        </span>
                      </div>

                      <p className="fac-desc">{facility.description}</p>
                    </div>

                    <div className="fac-card-footer">
                      <span></span>
                      <span>View Details -&gt;</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* READ-ONLY DETAIL MODAL */}
        {selectedFacility && (
          <div
            onClick={() => setSelectedFacility(null)}
            className="fac-modal-backdrop"
          >
            <div onClick={(e) => e.stopPropagation()} className="fac-modal-card">
              <button
                type="button"
                onClick={() => setSelectedFacility(null)}
                aria-label="Close modal"
                className="fac-modal-close"
              >
                <X size={20} />
              </button>

              <div className="fac-modal-media">
                {selectedFacility.isCustomThiruAmbulance ? (
                  <ThiruAmbulanceVisual onError={handleImageError} />
                ) : (
                  <>
                    <img
                      src={selectedFacility.image}
                      alt={selectedFacility.name}
                      onError={handleImageError}
                      className="fac-modal-img"
                    />
                    <div className="fac-media-gradient" />
                    <div className="fac-modal-caption">
                      <span className="fac-modal-badge">{selectedFacility.tag}</span>
                      <h3 className="fac-modal-title">{selectedFacility.name}</h3>
                      <p className="fac-modal-sub">{selectedFacility.fullName}</p>
                    </div>
                  </>
                )}
              </div>

              <div className="fac-modal-body">
                {selectedFacility.isCustomThiruAmbulance && (
                  <div style={{ marginBottom: '12px' }}>
                    <h3 className="fac-card-title">{selectedFacility.name}</h3>
                    <p className="fac-modal-sub" style={{ color: '#0c3479' }}>
                      {selectedFacility.fullName}
                    </p>
                  </div>
                )}

                <p className="fac-modal-desc">{selectedFacility.description}</p>

                <div className="fac-modal-box">
                  <p className="fac-modal-box-title">Key Clinical Features</p>
                  <ul className="fac-modal-list">
                    {selectedFacility.highlights.map((item, idx) => (
                      <li key={idx} className="fac-modal-item">
                        <CheckCircle2
                          size={16}
                          style={{ color: '#0a3e97', flexShrink: 0, marginTop: '2px' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="fac-modal-footer">
                  <span className="fac-modal-loc">
                    <Clock size={16} />
                    Available at Dr. Thiru Hospital, Salem
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedFacility(null)}
                    className="fac-modal-btn"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}