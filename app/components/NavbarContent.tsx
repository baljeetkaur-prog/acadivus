"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import "./Navbar.css";
import { FaChevronDown, FaBars, FaTimes } from "react-icons/fa";
import { useSearchParams } from "next/navigation";

export default function NavbarContent() {
 const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
   useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10); // trigger after small scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const searchParams = useSearchParams();

const activeCountry =
  (searchParams.get("country") || "uk").toLowerCase();
  

  return (
    <>
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">

      <div className="nav-logo">
  <Link href="/">
    <div className="logo-wrap">
      <Image
        src="/images/finalllogo.png"
        alt="Logo"
        width={140}
        height={60}
        priority
      />
    </div>
  </Link>
</div>

          {/* Desktop Menu */}
          <nav className="nav-links">
            <Link href="/about">About Us</Link>

         <div className="nav-item dropdown">
  <Link href="/destinations">
    Destinations <FaChevronDown className="icon" />
  </Link>

  <div className="dropdown-menu">
 <Link
  href="/destinations?country=uk"
    scroll={false}
  className={`dropdown-item ${
    activeCountry === "uk" ? "active" : ""
  }`}
>
      <Image src="/images/navflag_1.png" alt="UK" width={24} height={16} />
      <span>UK</span>
    </Link>

  <Link
    scroll={false}
  href="/destinations?country=usa"
  className={`dropdown-item ${activeCountry === "usa" ? "active" : ""}`}
>
  <Image src="/images/navflag_2.webp" alt="USA" width={24} height={16} />
  <span>USA</span>
</Link>

<Link
  scroll={false}
  href="/destinations?country=canada"
  className={`dropdown-item ${activeCountry === "canada" ? "active" : ""}`}
>
  <Image src="/images/navflag_3.png" alt="Canada" width={24} height={16} />
  <span>Canada</span>
</Link>

<Link
  scroll={false}
  href="/destinations?country=ireland"
  className={`dropdown-item ${activeCountry === "ireland" ? "active" : ""}`}
>
  <Image src="/images/navflag_4.png" alt="Ireland" width={24} height={16} />
  <span>Ireland</span>
</Link>

<Link
  scroll={false}
  href="/destinations?country=france"
  className={`dropdown-item ${activeCountry === "france" ? "active" : ""}`}
>
  <Image src="/images/franceflag.jpeg" alt="France" width={24} height={16} />
  <span>France</span>
</Link>

<Link
  scroll={false}
  href="/destinations?country=poland"
  className={`dropdown-item ${activeCountry === "poland" ? "active" : ""}`}
>
  <Image src="/images/navflag_6.png" alt="Poland" width={24} height={16} />
  <span>Poland</span>
</Link>

<Link
  scroll={false}
  href="/destinations?country=netherlands"
  className={`dropdown-item ${activeCountry === "netherlands" ? "active" : ""}`}
>
  <Image src="/images/netherlands_flag.jpeg" alt="Netherlands" width={24} height={16} />
  <span>Netherlands</span>
</Link>
  </div>
</div>

            <Link href="/services" className="nav-item">
              Services
            </Link>

            <Link href="/blog">Blogs</Link>
            <Link href="/contact">Contact</Link>
          </nav>

          {/* Desktop Button */}
          <div className="nav-action">
            <Link href="/enquire-now" className="btn">
              Enquire Now
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="hamburger" onClick={() => setOpen(true)}>
            <FaBars />
          </div>

        </div>
      </header>

      {/* MOBILE SIDEBAR */}
 {/* MOBILE SIDEBAR */}
<div className={`sidebar ${open ? "active" : ""}`}>

  {/* FULL BLACK TOP */}
  <div className="sidebar-top">
<div className="sidebar-logo">
  <Image
    src="/images/finalllogo.png"
    alt="Logo"
    width={160}
    height={70}
  />
</div>

    <FaTimes className="close" onClick={() => setOpen(false)} />
  </div>

  {/* MENU */}
  <div className="sidebar-menu">
    <Link href="/about" onClick={() => setOpen(false)}>About Us</Link>
    <Link href="/destinations" onClick={() => setOpen(false)}>Destinations</Link>
    <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
    <Link href="/blog" onClick={() => setOpen(false)}>Blogs</Link>
    <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
  </div>

  {/* BUTTON */}
  <div className="sidebar-bottom">
    <Link href="/enquire-now" className="sidebar-btn" onClick={() => setOpen(false)}>
      Get In Touch
    </Link>
  </div>

</div>

      {/* BACKDROP */}
      {open && <div className="backdrop" onClick={() => setOpen(false)} />}
    </>
  );
}