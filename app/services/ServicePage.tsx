"use client";

import "./ServicePage.css";
import Link from "next/link";
import { FaFileAlt, FaGlobe, FaGraduationCap, FaUniversity, FaUserTie } from "react-icons/fa";

export default function ServicePage() {
  return (
    <div className="servicepg-wrapper">

      {/* 🔥 BANNER */}
      <div className="servicepg-banner">
        <div className="servicepg-banner-overlay">
          <div className="servicepg-banner-inner">
            <h1>Our Services</h1>

            <p className="servicepg-breadcrumb">
              <Link href="/" className="servicepg-home-link">Home</Link>
              <span className="servicepg-sep"> &gt; </span>
              <span className="servicepg-current">Services</span>
            </p>
          </div>
        </div>
      </div>

      {/* INTRO */}
      <div className="servicepg-intro">
        <div className="servicepg-container">

          <div className="servicepg-badge">What We Offer</div>

       <h2 className="servicepg-heading">
  Empowering Students for <span>Global Success</span>
</h2>

          <p className="servicepg-para">
            We provide complete support from selecting the right course to
            securing your visa. Our team ensures a smooth and successful
            journey for your international education goals.
          </p>

        </div>
      </div>

      {/* SERVICES */}
      <div className="servicepg-services">
        <div className="servicepg-container">

          {/* SERVICE 1 */}
          <div className="servicepg-row">

            {/* LEFT POINTS */}
            <div className="servicepg-points">
          <h3 className="point-head">University Admission Assistance</h3>
<ul>
  <li>Partner university selection</li>
  <li>Profile evaluation & shortlisting</li>
  <li>Application & documentation support</li>
  <li>Admission offer guidance</li>
</ul>
            </div>

            {/* RIGHT BOX */}
            <div className="servicepg-box">
              <div className="servicepg-icon-box">
                <FaGraduationCap />
              </div>
              <h4 className="para-head">Direct University Tie-Up Support</h4>
<p>
We work closely with trusted international universities to simplify your admission process.
Our team helps you shortlist the right institutions based on your academic profile,
ensuring higher chances of acceptance and a smooth application journey from start to finish.
</p>
            </div>

          </div>

          {/* SERVICE 2 (REVERSED) */}
          <div className="servicepg-row reverse">

            {/* LEFT BOX */}
        <div className="servicepg-box blue">
  <div className="servicepg-icon-box blue">
    <FaUniversity />
  </div>
              <h4 className="para-head">Hassle-Free Visa Process</h4>
  <p>
    We simplify your student visa process with expert documentation support,
    mock interviews, and step-by-step guidance to improve approval chances
    for countries like Canada, UK, USA, and Australia.
  </p>
            </div>

            {/* RIGHT POINTS */}
            <div className="servicepg-points">
           <h3 className="point-head">Student Visa Assistance</h3>
<ul>
  <li>Visa application filing</li>
  <li>Interview preparation</li>
  <li>Financial document guidance</li>
  <li>Embassy appointment support</li>
</ul>
            </div>

          </div>
          {/* SERVICE 3 */}
<div className="servicepg-row">

  {/* LEFT POINTS */}
<div className="servicepg-points">
  <h3 className="point-head">Scholarship & Financial Aid</h3>
  <ul>
    <li>University scholarship search</li>
    <li>Eligibility evaluation</li>
    <li>Education loan assistance</li>
    <li>Fee waiver guidance</li>
  </ul>
</div>

  {/* RIGHT BOX */}
<div className="servicepg-box green">
  <div className="servicepg-icon-box green">
    <FaGraduationCap />
  </div>

   <h4 className="para-head">Financial Support for Students</h4>
  <p>
    We help you explore scholarships, grants, and education loan options
    from partner universities abroad, making your study journey more affordable
    and stress-free.
  </p>
</div>

</div>
{/* SERVICE 4 */}
<div className="servicepg-row reverse">

  {/* LEFT BOX */}
  <div className="servicepg-box purple">
    <div className="servicepg-icon-box purple">
      <FaUniversity />
    </div>

   <h4 className="para-head">Scholarship & Funding Support</h4>
  <p>
    We help you unlock scholarships, grants, and education loan options
    from top international universities, making your study abroad journey
    more affordable and achievable.
  </p>
  </div>

  {/* RIGHT POINTS */}
<div className="servicepg-points">
   <h3 className="point-head">Financial Assistance Guidance</h3>
  <ul>
    <li>Merit-based scholarship matching</li>
    <li>Need-based financial aid options</li>
    <li>Education loan documentation support</li>
    <li>Application & essay assistance</li>
  </ul>
</div>

</div>
{/* SERVICE 5 */}
<div className="servicepg-row">

  {/* LEFT POINTS */}
<div className="servicepg-points">
   <h3 className="point-head">IELTS & English Proficiency Training</h3>
  <ul>
    <li>IELTS, TOEFL & PTE coaching</li>
    <li>Daily speaking practice sessions</li>
    <li>Full-length mock tests</li>
    <li>Band score improvement strategy</li>
  </ul>
</div>

  {/* RIGHT BOX */}
  <div className="servicepg-box gold">
    <div className="servicepg-icon-box gold">
      <FaGraduationCap />
    </div>

   <h4 className="para-head">Score-Oriented Language Training</h4>
  <p>
    We offer structured coaching programs designed to help students achieve
    the required IELTS, TOEFL, or PTE scores for top international universities,
    with personalized feedback and practice support.
  </p>
  </div>

</div>
{/* SERVICE 6 */}
<div className="servicepg-row reverse">

  {/* LEFT BOX */}
  <div className="servicepg-box pink">
    <div className="servicepg-icon-box pink">
      <FaFileAlt />
    </div>

   <h4 className="para-head">SOP & Application Documentation</h4>
  <p>
    We create compelling Statements of Purpose (SOP), Letters of Recommendation (LOR),
    and complete application documents tailored to university requirements,
    helping you stand out in the admission process.
  </p>
  </div>

  {/* RIGHT POINTS */}
<div className="servicepg-points">
  <h3 className="point-head">Application Document Support</h3>
  <ul>
    <li>Professionally written SOPs</li>
    <li>LOR structuring & formatting</li>
    <li>Resume/CV enhancement</li>
    <li>Application error-free review</li>
  </ul>
</div>

</div>
{/* SERVICE 7 */}
<div className="servicepg-row teal-row">

  {/* LEFT POINTS */}
 <div className="servicepg-points">
  <h3 className="point-head">Post-Arrival Support</h3>
  <ul>
    <li>Accommodation search assistance</li>
    <li>Airport pickup coordination</li>
    <li>Local registration & documentation help</li>
    <li>Part-time job search guidance</li>
  </ul>
</div>

  {/* RIGHT BOX */}
  <div className="servicepg-box teal">
    <div className="servicepg-icon-box teal">
      <FaGlobe />
    </div>

    <h4 className="para-head">Complete Settlement Support</h4>
  <p>
    We ensure a smooth transition after you arrive abroad by helping you with
    accommodation, local formalities, and essential settling-in support so you
    can focus on your studies without stress.
  </p>
  </div>

</div>
{/* SERVICE 8 */}
<div className="servicepg-row indigo-row">

  {/* LEFT BOX */}
  <div className="servicepg-box indigo">
    <div className="servicepg-icon-box indigo">
      <FaUserTie />
    </div>

 
  <h4 className="para-head">Career & Study Abroad Counselling</h4>
  <p>
    We help you make informed decisions about your career, course, and country
    selection based on your academic background, interests, and future goals.
  </p>
  </div>

  {/* RIGHT POINTS */}
<div className="servicepg-points">
  <h3 className="point-head">Personalised Career Planning</h3>
  <ul>
    <li>1-on-1 career counselling sessions</li>
    <li>Profile & interest evaluation</li>
    <li>Course and country matching</li>
    <li>Long-term career roadmap guidance</li>
  </ul>
</div>
</div>


        </div>
{/* CTA SECTION */}
<div className="servicepg-cta">
  <div className="servicepg-cta-container">

    <div className="servicepg-cta-image">
      <img src="/images/cta_service.png" alt="Enquire CTA" />
      
      <div className="servicepg-cta-content">
        <h2>Ready to Start Your Study Abroad Journey?</h2>
        <p>
          Get personalized guidance from our experts and make your dream of studying abroad a reality.
        </p>

        <Link href="/contact" className="servicepg-cta-btn">
         Contact Us
        </Link>
      </div>

    </div>

  </div>
</div>
      </div>

    </div>
  );
}