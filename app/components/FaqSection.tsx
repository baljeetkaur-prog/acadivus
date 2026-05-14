"use client";

import { useState } from "react";
import "./FaqSection.css";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    q: "What services does Acadivus Group provide?",
    a: "Acadivus Group offers end-to-end study abroad support including university shortlisting, application processing, visa assistance, and personalized counselling.",
  },
  {
    q: "Can you help me secure scholarships?",
    a: "Yes, we guide you in identifying and applying for scholarships based on your academic profile, helping reduce your overall study expenses.",
  },
  {
    q: "Which countries can I apply to through Acadivus Group?",
    a: "We provide admission support for top universities across the UK, USA, Canada, Ireland, France, Poland, and the Netherlands.",
  },
  {
    q: "Do you provide IELTS, TOEFL, or PTE preparation support?",
    a: "Yes, we offer expert guidance and resources to help you prepare for IELTS, TOEFL, and PTE exams with confidence.",
  },
  {
    q: "Is the counselling session free?",
    a: "We offer a free initial consultation to understand your goals, followed by optional premium guidance for a more personalized and structured approach.",
  },
];
export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-wrapper">
      <div className="faq-container">

        {/* LEFT */}
        <div className="faq-left">
<span className="faq-badge">Frequently Asked Questions</span>

<h2>
  Everything You Need to Know About <span>Studying Abroad</span>
</h2>

<p>
  Get clear answers to common questions about admissions, visas, scholarships,
  and how Acadivus Group supports you throughout your global education journey.
</p>
        </div>

        {/* RIGHT */}
        <div className="faq-right">
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`faq-box ${openIndex === i ? "active" : ""}`}
              onClick={() => setOpenIndex(i)}
            >
              <div className="faq-question">
                <span>{item.q}</span>
                <FaChevronDown className="icon" />
              </div>

<div className={`faq-answer ${openIndex === i ? "open" : ""}`}>
  <div className="faq-answer-inner">
    {item.a}
  </div>
</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}