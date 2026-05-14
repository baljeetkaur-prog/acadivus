"use client";

import React, { useEffect, useRef, useState } from "react";
import "./About.css";
import Link from "next/link";
import { FaPhoneAlt, FaPhoneVolume } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function AboutPage() {
  const [years, setYears] = useState(0);
const sectionRef = useRef(null);
const expRef = useRef(null);
const hasAnimated = useRef(false);
gsap.registerPlugin(ScrollTrigger);
useEffect(() => {
  const obj = { value: 0 };

  const tween = gsap.to(obj, {
    value: 16,
    duration: 3.5,
    ease: "power1.out",
    scrollTrigger: {
      trigger: expRef.current, // 🔥 IMPORTANT FIX
      start: "top 80%",        // triggers when box is near viewport
      toggleActions: "play none none none",
    },
    onUpdate: () => {
      setYears(Math.floor(obj.value));
    }
  });

  return () => {
    tween.kill();
  };
}, []);
  return (
    <div className="about-wrapper">

      {/* Banner */}
      <div className="about-banner">
        <div className="about-banner-overlay">
          <div className="about-banner-inner">
            <h1>About Us</h1>

            <p className="breadcrumb">
              <Link href="/" className="home-link">Home</Link>
              <span className="sep"> &gt; </span>
              <span className="current">About Us</span>
            </p>
          </div>
        </div>
      </div>

      {/* ABOUT CONTENT SECTION */}
    <div className="aboutpage-section" ref={sectionRef}>

        <div className="aboutpage-container">

          {/* LEFT SIDE */}
          <div className="aboutpage-left">

            <div className="aboutpage-img-grid">

              {/* bottom-left image (slightly lower) */}
              <img
                src="/images/aboutpg1.jpeg"
                className="aboutpage-img aboutpage-img-1"
                alt="about1"
              />

              {/* top-right image */}
<div className="aboutpage-img-right-wrap">
  <img
    src="/images/about2.png"
    className="aboutpage-img aboutpage-img-2"
    alt="about2"
  />

  {/* EXP BOX INSIDE SAME WRAPPER */}
<div className="aboutpage-exp-box" ref={expRef}>
  <span className="exp-number">{years}+</span>
    <span className="exp-sep">|</span>
    <span className="exp-text">Years of Experience</span>
  </div>
</div>

            </div>

          </div>

          {/* RIGHT SIDE */}
        {/* RIGHT SIDE */}
<div className="aboutpage-right">

  <span className="aboutpage-badge">Who We Are</span>

  <h2 className="aboutpage-title">
    Connecting Students with <span>Global Universities</span>
  </h2>

<p className="aboutpage-text">
  Acadivus Group is a global EdTech platform dedicated to guiding students toward international education opportunities. As the <strong>True North for Your Higher Education</strong>, we connect students with leading universities across the USA, UK, Canada, Australia, and Europe.
</p>

<p className="aboutpage-text">
  We work closely with accredited partner institutions to simplify the entire study abroad journey — from course selection and application processing to admission support, visa guidance, and pre-departure assistance.
</p>

<p className="aboutpage-text">
  Our mission is to make global education more accessible, transparent, and achievable for every student, regardless of background or location.
</p>

<p className="aboutpage-text">
  With expert counselors and strong international collaborations, Acadivus Group ensures students make informed decisions and build successful global careers.
</p>

  <div className="aboutpage-phone">
    <FaPhoneVolume className="aboutpage-phone-icon" />
    <span>+44 7459 067104</span>
  </div>

</div>

        </div>

      </div>
      {/* MISSION VISION VALUES SECTION */}
      <div className="mvv-wrapper">
<div className="mvv-section">

  {/* MISSION */}
  <div className="mvv-row mvv-mission">
<div className="mvv-text mvv-glow">
    <div className="mvv-text">
 <span className="mvv-badge">Our Mission</span>

<h2>
  Guiding Students with <span>Clarity & Direction</span>
</h2>

<p>
  Our mission is to act as the <strong>true north for higher education</strong>,
  guiding students toward the right international opportunities with transparency,
  reliability, and personalized support. We ensure every student moves forward
  with clarity and confidence in achieving their global academic and career goals.
</p>
    </div>
    </div>

    <div className="mvv-image">
      <img src="/images/mission.jpeg" alt="mission" />
    </div>

  </div>

  {/* VISION */}
  <div className="mvv-row mvv-vision">

    <div className="mvv-image">
      <img src="/images/vision.jpeg" alt="vision" />
    </div>
<div className="mvv-text mvv-glow">
    <div className="mvv-text">
<span className="mvv-badge">Our Vision</span>

<h2>
  Making <span>Global Education Accessible</span>
</h2>

<p>
  We envision a future where every student, regardless of background,
  has access to world-class education and global opportunities — enabling
  them to build successful careers and meaningful lives without barriers.
</p>
    </div>
    </div>

  </div>

  {/* VALUES */}
  <div className="mvv-row mvv-values">
<div className="mvv-text mvv-glow">
    <div className="mvv-text">
<span className="mvv-badge">Our Values</span>

<h2>
  Built on <span>Trust, Excellence & Integrity</span>
</h2>

<p>
  We are driven by honesty, a student-first approach, and a commitment to
  long-term success. Our values reflect ethical practices, transparent guidance,
  and a relentless focus on delivering real outcomes for every student we support.
</p>
    </div>
    </div>

    <div className="mvv-image">
      <img src="/images/values.jpeg" alt="values" />
    </div>

  </div>

</div>
</div>
<div className="journey-section">
  <div className="journey-wrapper">

  <div className="journey-header">
    <span className="journey-badge">Our Journey</span>
    <h2>
      Our <span>Journey</span>
    </h2>
    <p>
      Over the past 16 years, we have helped thousands of students achieve their dream of studying abroad. From a small guidance initiative to a global education platform, our journey has been built on trust, dedication, and consistent results.
    </p>
  </div>

  <div className="timeline">

    <div className="timeline-item">
      <div className="dot"></div>
      <h4>2009</h4>
      <p>Started as a small student guidance initiative.</p>
    </div>

    <div className="timeline-item">
      <div className="dot"></div>
      <h4>2013</h4>
      <p>Expanded partnerships with international universities.</p>
    </div>

    <div className="timeline-item">
      <div className="dot"></div>
      <h4>2017</h4>
      <p>Crossed 1000+ successful student admissions abroad.</p>
    </div>

    <div className="timeline-item">
      <div className="dot"></div>
      <h4>2020</h4>
      <p>Digitized complete admission and counseling process.</p>
    </div>

    <div className="timeline-item">
      <div className="dot"></div>
      <h4>2026</h4>
      <p>Established as a global education platform with 16+ years legacy.</p>
    </div>

  </div>

</div>
</div>
{/* LEADERSHIP SECTION */}
<div className="leadership-section">

  <div className="leadership-container">

    {/* LEFT IMAGE */}
    <div className="leadership-left">
      <img src="/images/director.png" alt="Director" />
    </div>

    {/* RIGHT CONTENT */}
    <div className="leadership-right">

      <span className="leadership-badge">Leadership</span>

      <h2 className="leadership-title">
        Message from Our <span>Director</span>
      </h2>

      <p className="leadership-text">
        At Acadivus Group, our vision has always been to make global education accessible, transparent, and truly student-focused. We believe every student deserves the right guidance to unlock international opportunities and build a successful future.
      </p>

      <p className="leadership-text">
        Over the years, we have worked with thousands of students and partnered with leading universities worldwide. Our commitment remains the same — to guide every student with honesty, care, and excellence at every step of their journey.
      </p>

      <p className="leadership-text">
        I personally welcome you to Acadivus Group and assure you that we will continue to support your dreams with dedication and integrity.
      </p>

  <div className="leadership-name">
  <div className="director-name">Name Director</div>
  <div className="director-role">Director, Acadivus Group</div>
</div>

    </div>

  </div>

</div>
<div className="universities-section">

  <div className="universities-container">

    {/* HEADER */}
    <div className="universities-header">
      <span className="universities-badge">Our Partners</span>

      <h2>
        Partnered with <span>Top Universities</span>
      </h2>

      <p>
        We collaborate with leading universities across the globe to provide students with trusted, high-quality international education opportunities.
      </p>
    </div>

    {/* LOGO GRID */}
    <div className="universities-grid">

      {[
        "/images/uni1.png","/images/uni2.png","/images/uni3.png","/images/uni4.png","/images/uni5.jpg","/images/uni6.jpg",
        "/images/uni7.jpg","/images/uni8.png","/images/uni9.png","/images/uni10.png","/images/uni11.png","/images/uni12.png",
        "/images/uni13.png","/images/uni14.png","/images/uni15.jpg","/images/uni16.png","/images/uni17.jpg","/images/uni18.png",
        "/images/uni19.png","/images/uni20.png","/images/uni21.png","/images/uni22.png","/images/uni23.png", "/images/uni24.jpg"
      ].map((logo, index) => (
        <div key={index} className="university-logo">
          <img src={logo} alt={`university-${index}`} />
        </div>
      ))}

    </div>

  </div>

</div>
{/* BRAND OUTRO SECTION */}
<div className="brand-outro">

  <div className="brand-outro-container">

    <h2 className="brand-title">
      ACADIVUS GROUP
    </h2>

    <p className="brand-tagline">
     True North for Your Higher Education
    </p>
    {/* CTA BUTTON */}
<div className="brand-cta">
  <Link href="/enquire-now" className="brand-btn">
    Enquire Now
  </Link>
</div>

  </div>

</div>

    </div>
  );
}