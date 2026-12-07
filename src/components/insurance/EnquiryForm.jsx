"use client";
import { useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { siteConfig } from "@/config/site";
import { partners } from "@/data/insurance";
import { whatsappLink, toNameCase, toSentenceCase, toPolicyCode } from "@/lib/utils";

const empty = { name: "", phone: "", insurer: "", policy: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter the patient's name.";
  if (!/^[6-9]\d{9}$/.test(v.phone.trim())) e.phone = "Enter a valid 10-digit mobile number.";
  if (!v.insurer) e.insurer = "Choose your insurance company or scheme.";
  return e;
}

export default function EnquiryForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  // Clean up case when the person leaves a field (so Caps Lock typing does not get saved as-is)
  const tidy = (k, fn) => () => setValues((v) => ({ ...v, [k]: fn(v[k]) }));
  const digitsOnly = (e) => setValues((v) => ({ ...v, phone: e.target.value.replace(/\D/g, "") }));

  const submit = (e) => {
    e.preventDefault();
    const cleaned = { ...values, name: toNameCase(values.name), policy: toPolicyCode(values.policy), message: toSentenceCase(values.message) };
    setValues(cleaned);
    const errs = validate(cleaned);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // TODO (later): send `values` to your backend here.
    setSent(true);
  };

  const reset = () => { setValues(empty); setErrors({}); setSent(false); };

  return (
    <div className="enquiry">
      <div className="enquiry-info">
        <h3>Talk to the insurance desk</h3>
        <p>Share your insurer and policy details. We will check your cover and tell you what to bring.</p>
        <a className="btn btn-light" href={`tel:${siteConfig.callNumber}`}><FaPhoneAlt /> {siteConfig.phones[0]}</a>
        <a className="btn btn-green" href={whatsappLink(siteConfig.whatsappNumber, "Hello, I have a question about insurance.")} target="_blank" rel="noreferrer">
          <FaWhatsapp /> Chat on WhatsApp
        </a>
      </div>

      {sent ? (
        <div className="enquiry-done" role="status">
          <FaCheckCircle />
          <h3>Thank you, {values.name.split(" ")[0]}.</h3>
          <p>We have your details for {values.insurer}. The insurance desk will contact you on {values.phone}.</p>
          <button type="button" className="btn btn-orange" onClick={reset}>Send another enquiry</button>
        </div>
      ) : (
        <form className="enquiry-form" onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="e-name">Patient name</label>
            <input id="e-name" value={values.name} onChange={set("name")} onBlur={tidy("name", toNameCase)} autoCapitalize="words" autoComplete="name" aria-invalid={!!errors.name} />
            {errors.name && <span className="err">{errors.name}</span>}
          </div>
          <div className="field">
            <label htmlFor="e-phone">Mobile number</label>
            <input id="e-phone" inputMode="numeric" maxLength={10} value={values.phone} onChange={digitsOnly} autoComplete="tel" aria-invalid={!!errors.phone} />
            {errors.phone && <span className="err">{errors.phone}</span>}
          </div>
          <div className="field">
            <label htmlFor="e-insurer">Insurance company or scheme</label>
            <select id="e-insurer" value={values.insurer} onChange={set("insurer")} aria-invalid={!!errors.insurer}>
              <option value="">Select</option>
              {partners.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
              <option value="Other">Other</option>
            </select>
            {errors.insurer && <span className="err">{errors.insurer}</span>}
          </div>
          <div className="field">
            <label htmlFor="e-policy">Policy number (optional)</label>
            <input id="e-policy" value={values.policy} onChange={set("policy")} onBlur={tidy("policy", toPolicyCode)} autoCapitalize="characters" spellCheck={false} />
          </div>
          <div className="field full">
            <label htmlFor="e-msg">Message (optional)</label>
            <textarea id="e-msg" rows={3} value={values.message} onChange={set("message")} onBlur={tidy("message", toSentenceCase)} autoCapitalize="sentences" />
          </div>
          <div className="field full">
            <button type="submit" className="btn btn-orange">Request a call back</button>
          </div>
        </form>
      )}
    </div>
  );
}
