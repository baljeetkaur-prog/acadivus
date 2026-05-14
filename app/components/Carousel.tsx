"use client";

import Image from "next/image";
import Link from "next/link";
import "./Carousel.css";
import { FaSearch, FaStar } from "react-icons/fa";

export default function Carousel() {
  return (
    <section className="carousel">
      <div className="carousel-inner">

        {/* LEFT CONTENT */}
        <div className="carousel-left">

        <div className="top-badge">
  True North for Your Higher Education • Acadivus Group
</div>

<h1>
  Your Global <span className="highlight">Education Journey</span> Starts Here
</h1>
        <p>
  Get placed in top international universities with trusted guidance,
  exclusive partnerships, and a clear path from application to visa.
  Acadivus Group helps you move forward with confidence.
</p>

          {/* CTA + SOCIAL PROOF */}
         <div className="carousel-bottom">

<Link href="/contact" className="btn-primary">
  <FaSearch className="btn-icon" />
  Explore Universities
</Link>

  {/* GROUPED ROW */}
  <div className="social-proof">
    
    <div className="avatars">
      <Image src="/images/stu1.png" alt="" width={38} height={38} />
      <Image src="/images/stu2.jpg" alt="" width={38} height={38} />
      <Image src="/images/stu3.png" alt="" width={38} height={38} />
    </div>

    <div className="rating">
   <div className="rating-title">
  Students Successfully Placed Worldwide
</div>

      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} />
        ))}
       <span className="score">4.9 (1,200+)</span>
      </div>
    </div>

  </div>

</div>
        </div>

        {/* RIGHT IMAGE */}
      <div className="carousel-right">
  <div className="image-wrapper">
    <div className="gold-circle"></div>

    <Image
      src="/images/carousel_img.png"
      alt="Student"
      width={350}
      height={300}
      priority
      className="hero-img"
    />
  </div>
</div>

      </div>
      {/* COUNTRY STRIP */}
<div className="country-strip">
  <div className="country-track">

    {[
     { name: "UK", img: "/images/flag1.png" },
      { name: "USA", img: "/images/flag2.png" },
      { name: "France", img: "/images/flag3.png" },
      { name: "Ireland", img: "/images/flag4.png" },
      { name: "Canada", img: "/images/flag5.png" },
      { name: "Netherlands", img: "/images/flag6.png" },
      { name: "Poland", img: "/images/flag7.png" },
    ].map((c, i) => (
      <div className="country-card" key={i}>
        <Image src={c.img} alt={c.name} width={30} height={20} />
        <span>{c.name}</span>
      </div>
    ))}

    {/* duplicate for infinite scroll */}
    {[
      { name: "UK", img: "/images/flag1.png" },
      { name: "USA", img: "/images/flag2.png" },
      { name: "France", img: "/images/flag3.png" },
      { name: "Ireland", img: "/images/flag4.png" },
      { name: "Canada", img: "/images/flag5.png" },
      { name: "Netherlands", img: "/images/flag6.png" },
      { name: "Poland", img: "/images/flag7.png" },
    ].map((c, i) => (
      <div className="country-card" key={`dup-${i}`}>
        <Image src={c.img} alt={c.name} width={30} height={20} />
        <span className="flagname">{c.name}</span>
      </div>
    ))}

  </div>
</div>
    </section>
  );
}