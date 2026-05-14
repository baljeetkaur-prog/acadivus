"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import "./UniversitiesSection.css";
import { FaPaperPlane } from "react-icons/fa";
import Link from "next/link";

type Country =
  | "UK"
  | "USA"
  | "Canada"
  | "Ireland"
  | "France"
  | "Poland"
  | "Netherlands";

const countries = [
  { name: "UK", flag: "/images/flag1.png" },
  { name: "USA", flag: "/images/flag2.png" },
  { name: "Canada", flag: "/images/flag5.png" },
  { name: "Ireland", flag: "/images/flag4.png" },
  { name: "France", flag: "/images/flag3.png" },
  { name: "Poland", flag: "/images/flag7.png" },
  { name: "Netherlands", flag: "/images/flag6.png" },
];

export default function UniversitiesSection() {
  const [country, setCountry] = useState<Country>("UK");
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 FETCH FROM BACKEND
  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const res = await fetch("/api/universities");
        const data = await res.json();

        if (data.success) {
          setUniversities(data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUniversities();
  }, []);

  // 🔥 FILTER BY COUNTRY
  const filteredUniversities = universities.filter(
    (uni) =>
      uni.country?.toLowerCase() === country.toLowerCase()
  );

  return (
    <section className="uniSec-wrapper">
      <div className="uniSec-container">

        {/* BADGE */}
        <div className="uniSec-badge">Global University Network</div>

        {/* HEADING */}
        <h2 className="uniSec-heading">
          Unlock Your Future with <span>Top Universities Worldwide</span>
        </h2>

        {/* COUNTRY SELECT */}
        <div className="uniSec-countries">
          {countries.map((c) => (
            <button
              key={c.name}
              className={`uniSec-countryBtn ${
                country === c.name ? "active" : ""
              }`}
              onClick={() => setCountry(c.name as Country)}
            >
              <Image
                src={c.flag}
                alt={c.name}
                width={22}
                height={16}
                className="uniSec-flag"
              />
              <span>{c.name}</span>
            </button>
          ))}
        </div>

        {/* CARDS */}
        <div className="uniSec-grid">

          {/* LOADING */}
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div className="uniSec-card skeleton-card" key={i}>
                <div className="skeleton-img" />
                <div className="uniSec-cardBody">
                  <div className="skeleton-title" />
                  <div className="skeleton-text" />
                </div>
              </div>
            ))
          ) : filteredUniversities.length === 0 ? (
            <div className="uniSec-empty">
              <p>No universities available for this destination yet.</p>
              <span>Please check back later or explore other countries.</span>
            </div>
          ) : (
            filteredUniversities.slice(0, 4).map((u) => (
              <div className="uniSec-card" key={u.slug}>

                <div className="uniSec-imgWrap">
                  <img
                    src={u.primaryImage?.url || "/fallback.jpg"}
                    alt={u.name}
                  />
                </div>

                <div className="uniSec-cardBody">

                  <div className="uniSec-topRow">
                    <div className="uniSec-logo">
                      <img
                        src={u.logo?.url || "/logo-fallback.png"}
                        alt="logo"
                      />
                    </div>

                    <div className="uniSec-titleBlock">
                      <h3>{u.name}</h3>
                      <p className="uniSec-location">{u.location}</p>
                    </div>
                  </div>

                  <p className="uniSec-desc">{u.excerpt}</p>

                  <Link
                    href={`/destinations/${u.slug}`}
                    className="uniSec-btn"
                  >
                    View More <FaPaperPlane />
                  </Link>

                </div>
              </div>
            ))
          )}
        </div>

        {/* CTA */}
        <div className="uniSec-ctaWrap">
          <Link href="/destinations" className="uniSec-exploreBtn">
            Explore More Universities
          </Link>
        </div>

      </div>
    </section>
  );
}