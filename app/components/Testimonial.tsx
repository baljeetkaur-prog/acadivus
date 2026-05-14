"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import "./Testimonial.css";
import {
  FaQuoteRight,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import Image from "next/image";

const testimonials = [
  {
    name: "Amandeep Kaur",
    country: "Study in UK",
    text: "Acadivus Group made my entire journey stress-free. From shortlisting universities to visa approval, everything was handled perfectly. I’m now studying at my dream university in the UK.",
    tags: ["Visa Approved in 14 Days", "Top 50 University"],
    image: "/images/stu2.jpg",
  },
  {
    name: "Rahul Sharma",
    country: "Study in USA",
    text: "The guidance I received was exceptional. They helped me secure admission along with a scholarship, and the visa process was faster than I expected.",
    tags: ["30% Scholarship", "Fast Admission"],
    image: "/images/stu3.png",
  },
  {
    name: "Simran Gill",
    country: "Study in Canada",
    text: "I was confused about choosing the right course, but their counselling made everything clear. Today, I’m studying in Canada with complete confidence.",
    tags: ["Top Ranked College", "Visa Approved"],
    image: "/images/stu2.jpg",
  },
  {
    name: "Arjun Mehta",
    country: "Study in Australia",
    text: "Highly professional team. They guided me step by step and ensured my application and visa process went smoothly without delays.",
    tags: ["Scholarship Help", "Top University"],
    image: "/images/stu1.png",
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

const slide = (dir: "next" | "prev") => {
  if (window.innerWidth <= 900) return; // 🔥 disable on mobile

  if (!trackRef.current || !cardRef.current) return;

  const maxIndex = testimonials.length - 2;

  const nextIndex =
    dir === "next"
      ? index >= maxIndex ? 0 : index + 1
      : index <= 0 ? maxIndex : index - 1;

  const cardWidth = cardRef.current.offsetWidth;
  const gap = 20;

  gsap.to(trackRef.current, {
    x: -(nextIndex * (cardWidth + gap)),
    duration: 0.8,
    ease: "power3.inOut",
  });

  setIndex(nextIndex);
};

  return (
    <section className="test-wrapper">
      <div className="test-container">

        <div className="test-head">
          <span className="test-badge">Student Success Stories</span>

        <h2>
  Real Journeys. <span>Proven Results.</span>
</h2>

        <p>
  Hear from students who turned their study abroad goals into reality
  with Acadivus Group — from university selection to visa approval.
</p>
        </div>

        {/* VIEWPORT */}
        <div className="test-slider-viewport">
          <div className="test-track" ref={trackRef}>

            {testimonials.map((t, i) => (
              <div className="test-card" key={i} ref={i === 0 ? cardRef : null}>

                <div className="test-top">
                  <div className="test-user">
                    <div className="avatar">
                  <Image src={t.image} alt={t.name} fill />
                    </div>

                    <div>
                      <h4>{t.name}</h4>
                    <span>{t.country} • Acadivus Group Student</span>
                    </div>
                  </div>

                  <FaQuoteRight className="quote" />
                </div>

                <p className="test-text">{t.text}</p>

                <div className="divider"></div>

                <div className="test-bottom">
                  <div className="tags">
                    {t.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>

                  <div className="stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>

        {/* NAV */}
        <div className="test-nav">
          <button onClick={() => slide("prev")}>
            <FaChevronLeft />
          </button>
          <button onClick={() => slide("next")}>
            <FaChevronRight />
          </button>
        </div>

      </div>
    </section>
  );
}