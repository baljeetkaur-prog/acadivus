"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import "./BlogSection.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

type Blog = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image?: {
    url: string;
  };
  author: string;
  createdAt: string;
};

export default function BlogSection() {
  const [index, setIndex] = useState(0);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // ✅ FETCH BLOGS FROM API
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();

        if (data.success) {
          const formattedBlogs = (data.data || []).map((b: Blog) => ({
            title: b.title,
            desc: b.excerpt,
            date: new Date(b.createdAt).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
            image: b.image?.url || "/images/placeholder.jpg",
            slug: b.slug,
          }));

          setBlogs(formattedBlogs);
        } else {
          setBlogs([]);
        }
      } catch (err) {
        console.error(err);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const maxIndex = Math.max(blogs.length - 3, 0);

  const slideTo = (i: number) => {
    if (window.innerWidth <= 900) return;
    if (!trackRef.current || !cardRef.current) return;

    const cardWidth = cardRef.current.offsetWidth;
    const gap = 20;

    gsap.to(trackRef.current, {
      x: -(i * (cardWidth + gap)),
      duration: 0.8,
      ease: "power3.inOut",
    });

    setIndex(i);
  };

  const next = () => {
    const nextIndex = index >= maxIndex ? 0 : index + 1;
    slideTo(nextIndex);
  };

  const prev = () => {
    const prevIndex = index <= 0 ? maxIndex : index - 1;
    slideTo(prevIndex);
  };

  useEffect(() => {
    if (window.innerWidth <= 900 || blogs.length <= 3) return;

    startAuto();

    return () => stopAuto();
  }, [index, blogs]);

  const startAuto = () => {
    stopAuto();

    intervalRef.current = setInterval(() => {
      next();
    }, 4000);
  };

  const stopAuto = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  return (
    <section className="blog-wrapper">
      <div className="blog-container">

        {/* HEADER */}
        <div className="blog-head">
          <span className="blog-badge">Knowledge Hub</span>

          <h2>
            Expert Insights for Your <span>Study Abroad Journey</span>
          </h2>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="blog-track">
            {Array.from({ length: 3 }).map((_, i) => (
              <div className="blog-card skeleton-card" key={i}>
                <div className="skeleton-img" />

                <div className="blog-content">
                  <div className="skeleton-title" />
                  <div className="skeleton-text" />
                  <div className="skeleton-text short" />
                </div>
              </div>
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <p>No blogs found.</p>
        ) : (
          <>
            {/* SLIDER */}
            <div
              className="blog-viewport"
              onMouseEnter={stopAuto}
              onMouseLeave={startAuto}
            >
              <div className="blog-track" ref={trackRef}>

                {blogs.map((b, i) => (
                  <div
                    className="blog-card"
                    key={i}
                    ref={i === 0 ? cardRef : null}
                  >

                    <div className="blog-img">
                      <Image
                        src={b.image}
                        alt={b.title}
                        fill
                        unoptimized
                      />

                      <span className="blog-date">{b.date}</span>
                    </div>

                    <div className="blog-content">
                      <h3>{b.title}</h3>

                      <p>{b.desc}</p>

                      <Link
                        href={`/blog/${b.slug}`}
                        className="read-more"
                      >
                        Read More <span>→</span>
                      </Link>
                    </div>

                  </div>
                ))}

              </div>
            </div>

            {/* NAV */}
            {blogs.length > 3 && (
              <div className="blog-nav">
                <button onClick={prev}>
                  <FaChevronLeft />
                </button>

                <button onClick={next}>
                  <FaChevronRight />
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  );
}