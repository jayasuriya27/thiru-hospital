'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';

const HOSPITAL_EMAILS = ['dr.thiruhospital@gmail.com', 'info@thiruhospital.in'];

const HOSPITAL_PHONES = [
  { label: 'Hospital Desk', number: '0427 2555 999', href: 'tel:04272555999' },
  { label: 'Direct Line', number: '+91 93433 79938', href: 'tel:+919343379938' },
];

export default function ContactUsPage() {
  const [copiedEmail, setCopiedEmail] = useState('');

  const handleCopyEmail = (email) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(''), 2000);
    }
  };

  return (
    <main className="contact-main">
      <div className="contact-container">
        {/* PAGE HEADING (replaces the banner) */}
        <header style={{ marginBottom: '24px' }}>
          <h1 className="contact-panel-title">Contact Us</h1>
          <p className="contact-panel-sub">
            Reach Dr. Thiru Neuro &amp; Multi Speciality Hospital in Ammapet, Salem by phone or
            email.
          </p>
        </header>

        {/* CONTACT INFORMATION CARDS */}
        <section aria-label="Contact Information" className="contact-info-grid">
          {/* 1. Address Card */}
          <div className="contact-info-card">
            <div className="contact-card-head">
              <div className="contact-card-head-left">
                <div className="contact-icon-badge">
                  <MapPin size={20} />
                </div>
                <span className="contact-info-label">Address</span>
              </div>
              <span className="contact-card-tag">Salem</span>
            </div>

            <div className="contact-card-body">
              <div className="contact-address-box">
                <p className="contact-info-text">
                  No 562/5, Cuddalore Main Road, Kamarajar Nagar Colony, Ammapet, Salem, Tamil Nadu
                  636014
                </p>
              </div>
            </div>
          </div>

          {/* 2. Email Card */}
          <div className="contact-info-card">
            <div className="contact-card-head">
              <div className="contact-card-head-left">
                <div className="contact-icon-badge">
                  <Mail size={20} />
                </div>
                <span className="contact-info-label">Email</span>
              </div>
              <span className="contact-card-tag">Direct Mail</span>
            </div>

            <div className="contact-card-body">
              {HOSPITAL_EMAILS.map((email) => (
                <div key={email} className="contact-email-box">
                  <a href={`mailto:${email}`} className="contact-info-link">
                    {email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(email)}
                    title={`Copy ${email}`}
                    aria-label={`Copy ${email}`}
                    className="contact-copy-btn"
                  >
                    {copiedEmail === email ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Phone Card */}
          <div className="contact-info-card">
            <div className="contact-card-head">
              <div className="contact-card-head-left">
                <div className="contact-icon-badge">
                  <Phone size={20} />
                </div>
                <span className="contact-info-label">Phone</span>
              </div>
              <span className="contact-card-tag">24/7 Line</span>
            </div>

            <div className="contact-card-body">
              <div className="contact-phone-list">
                {HOSPITAL_PHONES.map((phone) => (
                  <a key={phone.number} href={phone.href} className="contact-phone-pill">
                    <span>{phone.number}</span>
                    <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HOSPITAL MAP (full width now that the form is removed) */}
        <section className="contact-split-grid" style={{ gridTemplateColumns: '1fr' }}>
          <div className="contact-panel">
            <div className="contact-map-header">
              <div>
                <h2 className="contact-map-title">
                  Dr. Thiru Neuro &amp; Multi Speciality Hospital Pvt Ltd
                </h2>
                <p className="contact-map-addr">
                  Kamarajar Nagar Colony, Ammapet, Salem, Tamil Nadu 636014
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=DR.+THIRU+NEURO+%26+MULTI+SPECIALITY+HOSPITAL+PVT+LTD+Salem"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-map-btn"
              >
                <span>Open in Maps</span>
                <ExternalLink size={14} />
              </a>
            </div>

            <div className="contact-map-frame-wrap">
              <iframe
                title="Dr. Thiru Neuro and Multi Speciality Hospital Salem Location"
                src="https://www.google.com/maps?q=Dr.+Thiru+Neuro+and+Multi+Speciality+Hospital+Ammapet+Salem&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="contact-map-frame"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}