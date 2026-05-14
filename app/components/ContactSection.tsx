"use client";

import "./ContactSection.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import Image from "next/image";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import toast from "react-hot-toast";

export default function ContactSection() {
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [loading, setLoading] = useState(false);
const [captchaValue, setCaptchaValue] = useState<string | null>(null);

const handleSubmit = async (e: any) => {
  e.preventDefault();

  if (!captchaValue) {
    toast.error("Please verify reCAPTCHA");
    return;
  }

  setLoading(true);

  const formData = new FormData(e.currentTarget);

  // ✅ convert to JSON for backend
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    country: formData.get("country"),
    message: formData.get("message"),
    source: "contact-section", // 🔥 track form source
  };

  try {
    // ✅ 1. SAVE TO DATABASE
    await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // ✅ 2. SEND TO FORMSPREE (EMAIL)
    const res = await fetch("https://formspree.io/f/xrernrlr", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      toast.success("Request submitted successfully!");
      e.target.reset();
      setCaptchaValue(null);
      recaptchaRef.current?.reset();
    } else {
      toast.error("Failed to submit. Try again.");
    }

  } catch (error) {
    console.error(error);
    toast.error("Network error. Try again.");
  } finally {
    setLoading(false);
  }
};
  return (
    <section className="contact-wrapper">
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-left">

          <span className="contact-badge">Contact Us</span>

          <h2>
            Get In <span>Touch With Us</span>
          </h2>

          {/* INFO */}
          <div className="contact-info">

            <div className="info-row">
              <FaPhoneAlt />
              <span>+44 7459 067104</span>
            </div>

            <div className="info-row">
              <FaEnvelope />
              <span>info@acadivus.in</span>
            </div>

            <div className="info-row">
              <FaMapMarkerAlt />
              <span>19 Babington Road, Birmingham B2100D, UK</span>
            </div>
              <div className="info-row">
              <FaMapMarkerAlt />
              <span>Acadivus, Orchid Centre, 3rd Floor, IILM Institute, Sector 53, Gurugram, Haryana, India, 122022</span>
            </div>

          </div>

          {/* IMAGE */}
          <div className="contact-image">
            <Image src="/images/contact_sec.jpeg" alt="Contact" fill />
          </div>

        </div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-right">

<form className="contact-form" onSubmit={handleSubmit}>

  <h3>Book Free Consultation</h3>

  {/* NAME (full width) */}
  <div className="form-group">
    <label>
      Your Name
      <span className="required">*</span>
    </label>
   <input type="text" name="name" placeholder="Enter your name" required />
  </div>

  {/* ROW: EMAIL + PHONE */}
  <div className="form-row">
    
    <div className="form-group">
      <label>
        Your Email
        <span className="required">*</span>
      </label>
     <input type="email" name="email" placeholder="Enter your email" required />
    </div>

    <div className="form-group">
      <label>
        Phone Number
        <span className="required">*</span>
      </label>
     <input type="tel" name="phone" placeholder="Enter phone number" required />
    </div>

  </div>
  <div className="form-group">
  <label>
    Enquiring For Country
    <span className="required">*</span>
  </label>

<select name="country" required defaultValue="">
  <option value="" disabled hidden>
    Select a country
  </option>
  <option value="UK">UK</option>
  <option value="USA">USA</option>
  <option value="Canada">Canada</option>
  <option value="Netherlands">Netherlands</option>
  <option value="France">France</option>
  <option value="Ireland">Ireland</option>
  <option value="Poland">Poland</option>
</select>
</div>

  {/* MESSAGE (full width) */}
  <div className="form-group">
    <label>Consultation Reason</label>
   <textarea name="message" placeholder="Write your query..." rows={5}></textarea>
  </div>
  <div className="contact-recaptcha">
  <ReCAPTCHA
    sitekey="6LcVb8wsAAAAAMxlHxwMSAATulxtMYUfNVvDQT1-"
    onChange={(value) => setCaptchaValue(value)}
  />
</div>

<button type="submit" disabled={loading}>
  {loading ? "Submitting..." : "Submit Request"}
</button>

</form>

        </div>

      </div>
    </section>
  );
}