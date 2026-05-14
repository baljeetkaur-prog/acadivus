"use client";

import "./Footer.css";
import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaChevronRight,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">

        {/* LEFT */}
      <div className="footer-left">
  <Image src="/images/finalllogo.png" alt="Logo" width={250} height={50} />

  <p className="footer-desc">
    Acadivus Group helps students achieve their dream of studying abroad with
    expert guidance, seamless admission process, and trusted visa support.
  </p>

          <div className="footer-socials">
            <FaLinkedinIn />
            <FaInstagram />
            <FaFacebookF />
            <FaYoutube />
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-right">

          {/* DESTINATIONS */}
     {/* DESTINATIONS */}
<div className="footer-col">
  <h4>Destinations</h4>

  <ul>
    <li>
      <Link href="/destinations?country=uk">
        <FaChevronRight /> UK
      </Link>
    </li>

    <li>
      <Link href="/destinations?country=usa">
        <FaChevronRight /> USA
      </Link>
    </li>

    <li>
      <Link href="/destinations?country=canada">
        <FaChevronRight /> Canada
      </Link>
    </li>

    <li>
      <Link href="/destinations?country=netherlands">
        <FaChevronRight /> Netherlands
      </Link>
    </li>

    <li>
      <Link href="/destinations?country=france">
        <FaChevronRight /> France
      </Link>
    </li>

    <li>
      <Link href="/destinations?country=ireland">
        <FaChevronRight /> Ireland
      </Link>
    </li>

    <li>
      <Link href="/destinations?country=poland">
        <FaChevronRight /> Poland
      </Link>
    </li>
  </ul>
</div>

          {/* EXPLORE */}
      {/* EXPLORE */}
<div className="footer-col">
  <h4>Quick Links</h4>
  <ul>
    <li>
      <Link href="/">
        <FaChevronRight /> Home
      </Link>
    </li>

    <li>
      <Link href="/about">
        <FaChevronRight /> About Us
      </Link>
    </li>

    <li>
      <Link href="/destinations">
        <FaChevronRight /> Destinations
      </Link>
    </li>

    <li>
      <Link href="/services">
        <FaChevronRight /> Services
      </Link>
    </li>

    <li>
      <Link href="/blog">
        <FaChevronRight /> Blogs
      </Link>
    </li>

    <li>
      <Link href="/contact">
        <FaChevronRight /> Contact
      </Link>
    </li>
  </ul>
</div>

          {/* CONTACT */}
<div className="footer-col">
  <h4>Contact</h4>

  <p>
    <FaMapMarkerAlt /> 19 Babington Road, Birmingham B21 0DD, UK
  </p>

  <p>
    <FaMapMarkerAlt /> Acadivus, Orchid Centre, 3rd Floor, IILM Institute, 
    Sector 53, Gurugram, Haryana, India, 122022
  </p>

  <p>
    <FaPhoneAlt /> +44 7459 067104
  </p>

  <p>
    <FaEnvelope /> info@acadivus.in
  </p>
</div>

          {/* EXTRA */}
        <div className="footer-col">
  <h4>Explore</h4>
  <ul>
    <li>
      <Link href="/blog">
        <FaChevronRight /> Blogs
      </Link>
    </li>

  
  </ul>
</div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 Acadivus Group | Designed & Developed by{" "}
        <a href="https://socialsimba.com/" target="_blank">
          Social Simba
        </a>
      </div>
    </footer>
  );
}