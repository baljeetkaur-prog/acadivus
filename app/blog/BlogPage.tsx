"use client";

import "./BlogPage.css";
import Link from "next/link";
import { useState, useEffect } from "react";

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

export default function BlogPage() {
  const [blogList, setBlogList] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  const BLOGS_PER_PAGE = 12;
  const [currentPage, setCurrentPage] = useState(1);

  // ✅ FETCH BLOGS
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("/api/blogs");
        const data = await res.json();

        if (data.success) {
          setBlogList(data.data || []);
        } else {
          setBlogList([]);
        }
      } catch (err) {
        console.error(err);
        setBlogList([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const totalPages = Math.ceil(blogList.length / BLOGS_PER_PAGE);

  const startIndex = (currentPage - 1) * BLOGS_PER_PAGE;

  const currentBlogs = blogList.slice(
    startIndex,
    startIndex + BLOGS_PER_PAGE
  );

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="blogpg-wrapper">

      {/* BANNER */}
      <div className="blogpg-banner">
        <div className="blogpg-banner-overlay">
          <div className="blogpg-banner-inner">
            <h1>Our Blogs</h1>

            <p className="blogpg-breadcrumb">
              <Link href="/" className="blogpg-home-link">
                Home
              </Link>

              <span className="blogpg-sep"> &gt; </span>

              <span className="blogpg-current">Blogs</span>
            </p>
          </div>
        </div>
      </div>

      {/* INTRO */}
      <div className="blogpg-intro">
        <div className="blogpg-container">

          <div className="blogpg-badge">Latest Updates</div>

          <h2 className="blogpg-heading">
            Insights & <span>Stories</span> from Our Experts
          </h2>

          <p className="blogpg-para">
            Stay updated with the latest trends, study abroad tips, visa guidance,
            and success stories from students who achieved their dreams with us.
          </p>

        </div>
      </div>

      {/* BLOG SECTION */}
      <div className="blogpg-content">
        <div className="blogpg-container">

          {/* ✅ LOADING */}
{/* ✅ LOADING */}
{loading ? (
  <div className="blogpg-grid">
    {Array.from({ length: 6 }).map((_, i) => (
      <div className="blogpg-card skeleton-card" key={i}>
        <div className="skeleton-img" />

        <div className="blogpg-card-body">
          <div className="skeleton-title" />
          <div className="skeleton-text" />
          <div className="skeleton-text short" />
          <div className="skeleton-btn" />
        </div>
      </div>
    ))}
  </div>
) : blogList.length === 0 ? (
  <p>No blogs found.</p>
) : (
  <div className="blogpg-grid">
    {currentBlogs.map((blog) => (
      <div className="blogpg-card" key={blog._id}>
        {/* IMAGE */}
        <div className="blogpg-img-wrap">
          <img
            src={blog.image?.url || "/images/placeholder.jpg"}
            alt={blog.title}
          />

          <span className="blogpg-date-overlay">
            {formatDate(blog.createdAt)}
          </span>
        </div>

        {/* CONTENT */}
        <div className="blogpg-card-body">
          <h3 className="blogpg-title">{blog.title}</h3>

          <p className="blogpg-excerpt">
            {blog.excerpt}
          </p>

          <Link href={`/blog/${blog.slug}`}>
            <button className="blogpg-readmore">
              Read More <span className="blogpg-arrow">→</span>
            </button>
          </Link>
        </div>
      </div>
    ))}
  </div>
)}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="blogpg-pagination">

              <button
                className="blogpg-page-btn"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
              >
                Prev
              </button>

              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  className={`blogpg-page-btn ${currentPage === i + 1 ? "active" : ""}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                className="blogpg-page-btn"
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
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