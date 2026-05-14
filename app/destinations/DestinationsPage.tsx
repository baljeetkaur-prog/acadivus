"use client";

import "./DestinationsPage.css";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import { useSearchParams } from "next/navigation";
import UniversitiesSectionTopBar from "./UniversitiesSectionTopBar";
import { useRouter } from "next/navigation";

export default function DestinationsPage() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
const searchParams = useSearchParams();
const router = useRouter();

const handleCountryChange = (country: string) => {
  router.push(`/destinations?country=${country.toLowerCase()}`, {
    scroll: false,
  });
};

const countryFromUrl = searchParams.get("country") || "UK";
const [selectedCountry, setSelectedCountry] = useState(countryFromUrl);
useEffect(() => {
  setSelectedCountry(countryFromUrl);
  setCurrentPage(1);
}, [countryFromUrl]);
 
const itemsPerPage = 12;
const filteredUniversities = universities.filter(
  (uni) =>
    uni.country?.toLowerCase() === selectedCountry.toLowerCase()
);

const totalPages = Math.ceil(filteredUniversities.length / itemsPerPage);

const paginatedUniversities = filteredUniversities.slice(
  (currentPage - 1) * itemsPerPage,
  currentPage * itemsPerPage
);
useEffect(() => {
  setCurrentPage(1);
}, [selectedCountry]);

const goToPage = (page: number) => {
  setCurrentPage(page);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

  useEffect(() => {
    fetchUniversities();
  }, []);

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

  // ✅ SAFE HTML STRIP
  const stripHtml = (html?: string) => {
    if (!html) return "";
    return html.replace(/<[^>]+>/g, "");
  };

  return (
    <div className="destinations-wrapper">

      {/* 🔥 BANNER */}
      <div className="destinations-banner">
        <div className="destinations-banner-overlay">
          <div className="destinations-banner-inner">
            <h1>Destinations</h1>

            <p className="destinations-breadcrumb">
              <Link href="/" className="destinations-home-link">Home</Link>
              <span className="destinations-sep"> &gt; </span>
              <span className="destinations-current">Destinations</span>
            </p>
          </div>
        </div>
      </div>

      {/* 🔥 INTRO */}
      <div className="destinations-intro">
        <div className="destinations-container">
          <div className="destinations-badge">Explore the World</div>

          <h2 className="destinations-heading">
            Discover Your Perfect <span>Study Destination</span>
          </h2>

          <p className="destinations-para">
            Explore top study destinations across the globe with detailed insights
            into universities, courses, and opportunities tailored to your goals.
          </p>
<UniversitiesSectionTopBar
  selectedCountry={selectedCountry}
  setSelectedCountry={handleCountryChange}
/>
        </div>
      </div>

      {/* 🔥 LIST */}
      <div className="destinations-list">
        <div className="destinations-container">

{loading ? (
  <div className="destinations-grid">
    {Array.from({ length: 12 }).map((_, i) => (
      <div className="destCard skeleton-card" key={i}>
        
        <div className="skeleton-img" />

        <div className="destCardBody">

          <div className="destTopRow">
            <div className="skeleton-logo" />
            
            <div className="destTitleBlock">
              <div className="skeleton-title" />
              <div className="skeleton-text short" />
            </div>
          </div>

          <div className="skeleton-text" />
          <div className="skeleton-text short" />

          <div className="skeleton-btn" />
        </div>

      </div>
    ))}
  </div>
) : filteredUniversities.length === 0 ? (
  <div className="destinations-empty">
    <p>No universities available for this destination yet.</p>
    <span>Please check back later or explore other countries.</span>
  </div>
) : (
            <div className="destinations-grid">

            {paginatedUniversities.map((uni) => (
                <div className="destCard" key={uni.slug}>

                  {/* IMAGE */}
                  <div className="destImgWrap">
                    <img
                      src={uni.primaryImage?.url || "/fallback.jpg"}
                      alt={uni.name}
                    />
                  </div>

                  <div className="destCardBody">

                    {/* TOP */}
                    <div className="destTopRow">
                      <div className="destLogo">
                        <img
                          src={uni.logo?.url || "/logo-fallback.png"}
                          alt="logo"
                        />
                      </div>

                      <div className="destTitleBlock">
                        <h3>{uni.name}</h3>
                      <p className="destLocation">
  {uni.location}
</p>
                      </div>
                    </div>

                    {/* DESC */}
                 <p className="destDesc">
  {uni.excerpt}
</p>

                    {/* BUTTON */}
                 <Link
  href={`/destinations/${uni.slug}`}
  className="destBtn"
>
  View More <FaPaperPlane />
</Link>

                  </div>
                </div>
              ))}

            </div>
            
          )}
        {filteredUniversities.length > itemsPerPage && (
<div className="destinations-pagination">

  <button
    className="destinations-page-btn"
    disabled={currentPage === 1}
    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
  >
    Prev
  </button>

  {Array.from({ length: totalPages }).map((_, i) => (
    <button
      key={i}
      className={`destinations-page-btn ${
        currentPage === i + 1 ? "active" : ""
      }`}
      onClick={() => setCurrentPage(i + 1)}
    >
      {i + 1}
    </button>
  ))}

  <button
    className="destinations-page-btn"
    disabled={currentPage === totalPages}
    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
  >
    Next
  </button>

</div>
)}

        </div>
      </div>

    </div>
  );
}