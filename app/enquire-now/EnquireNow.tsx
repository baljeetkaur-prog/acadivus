"use client";

import "./EnquireNow.css";
import Link from "next/link";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { FaPaperPlane } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

export default function EnquireNow() {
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

  // 🔥 convert to object for DB
  const data = Object.fromEntries(formData.entries());

  try {
    // ✅ 1. Save in your DB
    await fetch("/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    // ✅ 2. Send to Formspree
    const res = await fetch("https://formspree.io/f/xrernrlr", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      toast.success("Enquiry submitted successfully!");
      e.target.reset();
      setCaptchaValue(null);
      recaptchaRef.current?.reset();
    } else {
      toast.error("Something went wrong.");
    }
  } catch (error) {
    console.error(error);
    toast.error("Network error.");
  } finally {
    setLoading(false);
  }
};
  return (
    
    <div className="enquirepg-wrapper">

      {/* 🔥 SAME BANNER */}
      <div className="enquirepg-banner">
        <div className="enquirepg-banner-overlay">
          <div className="enquirepg-banner-inner">
            <h1>Enquire Now</h1>

            <p className="enquirepg-breadcrumb">
              <Link href="/" className="enquirepg-home-link">Home</Link>
              <span className="enquirepg-sep"> &gt; </span>
              <span className="enquirepg-current">Enquire Now</span>
            </p>
          </div>
        </div>
      </div>
      {/* 🔥 FORM SECTION */}
<section className="enqform-section">
  <div className="enqform-container">

    {/* BADGE */}
    <div className="enqform-badge">Get In Touch</div>

    {/* HEADING */}
    <h2 className="enqform-heading">
      Start Your <span>Study Abroad Journey</span>
    </h2>

    {/* PARA */}
    <p className="enqform-para">
      Fill out the enquiry form and our experts will guide you with the best
      universities, courses, and admission process tailored to your goals.
    </p>

    {/* FORM */}
    <form className="enqform-form" onSubmit={handleSubmit}>

      <div className="enqform-grid">
        <div className="enqform-field">
      <label className="required">Full Name</label>
         <input type="text" name="fullName" placeholder="Enter your full name" required />
        </div>

        <div className="enqform-field">
          <label className="required">Email Address</label>
        <input type="email" name="email" placeholder="Enter your email" required />
        </div>

        <div className="enqform-field">
          <label className="required">Phone Number</label>
         <input type="tel" name="phone" placeholder="Enter your phone number" required />
        </div>

        <div className="enqform-field">
          <label className="required">Higher Education</label>
         <input type="text" name="education" placeholder="" />
        </div>

        <div className="enqform-field">
          <label className="required">Country Interested In</label>
<select name="country" defaultValue="">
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

        <div className="enqform-field">
          <label className="required">Address</label>
          <input type="text" name="address" placeholder="Enter your address" />
        </div>
      </div>

      <div className="enqform-field">
        <label>Your Message</label>
      <textarea name="message" placeholder="Write your query" rows={4}></textarea>
      </div>

      <div className="enqform-captcha">
        <ReCAPTCHA
          sitekey="6LcVb8wsAAAAAMxlHxwMSAATulxtMYUfNVvDQT1-"
          onChange={(value) => setCaptchaValue(value)}
        />
      </div>

<button type="submit" className="enqform-btn" disabled={loading}>
  {loading ? "Submitting..." : "Submit Enquiry"}{" "}
  <FaPaperPlane className="btn-icon" />
</button>
    </form>
  </div>
</section>

    </div>
  );
}