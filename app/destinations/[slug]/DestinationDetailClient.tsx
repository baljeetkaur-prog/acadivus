"use client";

import "./DestinationDetail.css";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function DestinationDetailClient({
  university,
  similarUniversities,
}: {
  university: any;
  similarUniversities: any[];
}) {

  const [activeFaq, setActiveFaq] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  // -----------------------------
  // FETCH UNIVERSITY
  // -----------------------------

  // -----------------------------
  // FETCH SIMILAR
  // -----------------------------

  // -----------------------------
  // IMAGES (SAFE)
  // -----------------------------
  const allImages = [
    university?.primaryImage?.url,
    ...(university?.secondaryImages || []).map((img: any) => img?.url),
  ].filter(Boolean);

  const images = allImages;

  // -----------------------------
  // AUTO SLIDER
  // -----------------------------
  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  const nextImage = () => {
    if (!images.length) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    if (!images.length) return;
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // -----------------------------
  // IMPORTANT: NO LOADING UI (YOUR REQUEST)
  // BUT SAFE RENDER
  // -----------------------------

  return (
    <div className="dd-wrapper">

      {/* BANNER */}
      <div
        className="dd-banner"
        style={{ backgroundImage: `url("/images/banner.png")` }}
      >
        <div className="dd-banner-overlay">
          <div className="dd-banner-inner">
            <h1>{university.name}</h1>

            <p className="dd-breadcrumb">
              <Link href="/">Home</Link>
              <span> &gt; </span>
              <Link href="/destinations">Destinations</Link>
              <span> &gt; </span>
              <span>{university.name}</span>
            </p>
          </div>
        </div>
      </div>

      {/* LAYOUT */}
      <div className="uni-layout">

        {/* LEFT */}
        <div className="uni-main">

          {/* IMAGE SLIDER */}
          <div className="uni-gallery">

            <div className="uni-main-image slider">

              <button className="slider-btn left" onClick={prevImage}>
                &#10094;
              </button>

              <div
                className="slider-track"
                style={{
                  transform: `translateX(-${activeIndex * 100}%)`,
                }}
              >
                {images.map((img: string, i: number) => (
                  <img key={i} src={img} className="slider-img" />
                ))}
              </div>

              <button className="slider-btn right" onClick={nextImage}>
                &#10095;
              </button>

            </div>

            {/* THUMBNAILS */}
            <div className="uni-thumbnails">
              {allImages.map((img: string, i: number) => (
                <img
                  key={i}
                  src={img}
                  className={images[activeIndex] === img ? "active" : ""}
                  onClick={() => setActiveIndex(i)}
                />
              ))}
            </div>

          </div>

          {/* HEADER */}
          <div className="uni-header">

            <div className="uni-header-left">
              <img
                src={university.logo?.url}
                className="uni-logo"
              />

              <div>
                <h2>{university.name}</h2>
                <p>{university.location}</p>
              </div>
            </div>

            <div className="uni-header-right">
              <Link href="/enquire-now" className="enquire-btn">
                Enquire Now <FaArrowRight />
              </Link>
            </div>

          </div>

          {/* SUMMARY */}
          {university.excerpt && (
            <div className="uni-excerpt">
              <h3>Quick Summary</h3>
              <p>{university.excerpt}</p>
            </div>
          )}

          {/* DESCRIPTION */}
          <div
            className="uni-description"
            dangerouslySetInnerHTML={{
              __html: university.description,
            }}
          />

          {/* FAQ */}
      <div className="uni-section">
  <h3>FAQs</h3>

  {university.faqs?.length ? (
    university.faqs.map((f: any, i: number) => (
      <div key={i} className="uni-faq-acc">

        <div
          className="uni-faq-q"
          onClick={() =>
            setActiveFaq(activeFaq === i ? -1 : i)
          }
        >
          <h4>{f.question}</h4>
          <span>{activeFaq === i ? "−" : "+"}</span>
        </div>

        {/* IMPORTANT FIX */}
        <div className={`uni-faq-a ${activeFaq === i ? "open" : ""}`}>
          <p>{f.answer}</p>
        </div>

      </div>
    ))
  ) : (
    <p>No FAQs available.</p>
  )}
</div>

        </div>

        {/* SIDEBAR */}
        <div className="uni-sidebar">

          <h3>Explore Universities</h3>

          {similarUniversities?.length ? (
            similarUniversities.map((uni: any, i: number) => (
              <Link
                href={`/destinations/${uni.slug}`}
                key={i}
                className="uni-side-item"
              >
                <img src={uni.primaryImage?.url} />
                <div>
                  <p>{uni.name}</p>
                  <span>{uni.location}</span>
                </div>
              </Link>
            ))
          ) : (
            <p>No similar universities found</p>
          )}

        </div>

      </div>
    </div>
  );
}