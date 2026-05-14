"use client";

import "./ContactPage.css";
import Link from "next/link";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import toast from "react-hot-toast";

export default function ContactPage() {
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
const formDataObj = {
  ...Object.fromEntries(formData.entries()),
  source: "contact-page", // ✅ ADD THIS
};

  try {
    // 🔥 1. SAVE TO DATABASE
    await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formDataObj),
    });

    // 🔥 2. SEND EMAIL (Formspree)
    const res = await fetch("https://formspree.io/f/xrernrlr", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      toast.success("Message sent successfully!");
      e.target.reset();
      setCaptchaValue(null);
      recaptchaRef.current?.reset();
    } else {
      toast.error("Failed to send message.");
    }
  } catch (error) {
    console.error(error);
    toast.error("Network error.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="contactpg-wrapper">

      {/* BANNER */}
      <div className="contactpg-banner">
        <div className="contactpg-banner-overlay">
          <div className="contactpg-banner-inner">
            <h1>Contact Us</h1>

            <p className="contactpg-breadcrumb">
              <Link href="/" className="contactpg-home-link">Home</Link>
              <span className="contactpg-sep"> &gt; </span>
              <span className="contactpg-current">Contact Us</span>
            </p>
          </div>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="contactpg-main">
        <div className="contactpg-container">

          {/* LEFT INFO */}
          <div className="contactpg-info-left">

         <div className="contactpg-card">
  <div className="contactpg-icon-circle">
    <FaMapMarkerAlt />
  </div>

  <div>
    <h4 className="contactpg-card-head">Address</h4>

    <p className="contactpg-card-para">
      <strong>UK Office:</strong><br />
      19 Babington Road, Birmingham B21 0DD, UK
    </p>

    <p className="contactpg-card-para contactpg-address-second">
      <strong>India Office:</strong><br />
      Acadivus, Orchid Centre, 3rd Floor, IILM Institute,<br />
      Sector 53, Gurugram, Haryana, 122022
    </p>
  </div>
</div>

            <div className="contactpg-card">
              <div className="contactpg-icon-circle">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="contactpg-card-head">Phone</h4>
                <p className="contactpg-card-para">+44 7459 067104</p>
              </div>
            </div>

            <div className="contactpg-card">
              <div className="contactpg-icon-circle">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="contactpg-card-head">Email</h4>
                <p className="contactpg-card-para">info@acadivus.in</p>
              </div>
            </div>

          </div>

          {/* RIGHT FORM */}
          <div className="contactpg-form-box">
            <h3>Send us a message</h3>

            <form className="contactpg-form" onSubmit={handleSubmit}>

              <div className="contactpg-form-row">
                <div className="contactpg-form-group">
                  <label>
                    Your Name <span className="contactpg-required">*</span>
                  </label>
                <input type="text" name="name" required placeholder="Enter your full name" />
                </div>

                <div className="contactpg-form-group">
                  <label>
                    Your Email <span className="contactpg-required">*</span>
                  </label>
                <input type="email" name="email" required placeholder="Enter your email address" />
                </div>
              </div>

              <div className="contactpg-form-group">
                <label>
                  Phone Number <span className="contactpg-required">*</span>
                </label>
            <input type="text" name="phone" required placeholder="Enter your phone number" />
              </div>

              <div className="contactpg-form-group">
                <label>
                  Your Message <span className="contactpg-required">*</span>
                </label>
<textarea
  name="message"
  rows={5}
  required
  placeholder="Write your message here..."
></textarea>
              </div>

              {/* 🔥 RECAPTCHA */}
              <div className="contactpg-recaptcha-box">
                <ReCAPTCHA
                  sitekey="6LcVb8wsAAAAAMxlHxwMSAATulxtMYUfNVvDQT1-"
                  onChange={(value) => setCaptchaValue(value)}
                />
              </div>

        <button type="submit" className="contactpg-submit-btn" disabled={loading}>
  {loading ? "Sending..." : "Contact Us"}
</button>

            </form>
          </div>

        </div>
      </div>

      {/* MAP */}
 <div className="contactpg-map">
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.5465983065073!2d77.101531775328!3d28.432934875774293!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1f54c18cd21d%3A0xe5382e71003dc375!2sOrchid%20Centre!5e0!3m2!1sen!2sin!4v1777439026613!5m2!1sen!2sin"
    loading="lazy"
    style={{ border: 0 }}
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

    </div>
  );
}