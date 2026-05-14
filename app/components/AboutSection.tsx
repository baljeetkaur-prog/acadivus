"use client";

import Image from "next/image";
import Link from "next/link";
import "./AboutSection.css";
import { FaCheck } from "react-icons/fa";

export default function AboutSection() {
  return (
    <section className="about">
      <div className="about-inner">

        {/* LEFT IMAGES */}
        <div className="about-images">

          {/* LEFT BIG IMAGE */}
          <div className="img-left">
          <Image 
  src="/images/about1.jpg" 
  alt="About 1" 
  fill 
  sizes="(max-width: 900px) 50vw, 500px"
/>
          </div>

          {/* RIGHT TWO */}
          <div className="img-right">
            <div className="img-small">
             <Image src="/images/about2.jpeg" alt="About 2" fill sizes="(max-width: 900px) 50vw, 250px" />
            </div>
            <div className="img-small">
             <Image src="/images/about3.jpg" alt="About 3" fill sizes="(max-width: 900px) 50vw, 250px" />
            </div>
          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">

          <div className="about-badge">Who We Are</div>

<h2>
  Guiding You Towards <span>Global Excellence</span>
</h2>
<p>
  Acadivus Group is your trusted partner in building an international future.
  With strong global university tie-ups and expert-led guidance, we
  simplify every step — from choosing the right course to successfully
  settling abroad.
</p>
          {/* POINTS */}
 <div className="about-points">

  <div className="point">
    <span className="tick">✓</span>
    <span>Direct access to partnered international universities</span>
  </div>

  <div className="point">
    <span className="tick">✓</span>
    <span>Complete admission & visa process handled by experts</span>
  </div>

  <div className="point">
    <span className="tick">✓</span>
    <span>One-on-one personalized career counselling</span>
  </div>

  <div className="point">
    <span className="tick">✓</span>
    <span>Guidance on scholarships & financial planning</span>
  </div>

  <div className="point">
    <span className="tick">✓</span>
    <span>Support for IELTS, TOEFL & PTE preparation</span>
  </div>

  <div className="point">
    <span className="tick">✓</span>
    <span>Post-admission assistance including accommodation</span>
  </div>

</div>

          {/* CTA */}
       <Link href="/about" className="about-btn">
  Discover Our Story
</Link>

        </div>

      </div>
    </section>
  );
}