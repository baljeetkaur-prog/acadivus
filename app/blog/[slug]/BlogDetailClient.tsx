"use client";

import { useEffect } from "react";
import Link from "next/link";
import { FaCalendarAlt, FaUser, FaShareAlt, FaArrowRight } from "react-icons/fa";
import toast from "react-hot-toast";

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  createdAt: string;
  image?: {
    url: string;
  };
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
}

interface Props {
  blog: BlogType;
  blogs: BlogType[];
}

export default function BlogDetailClient({ blog, blogs }: Props) {

  // SHARE FUNCTION
  const handleShare = async () => {
    const url = `${window.location.origin}/blog/${blog.slug}`;

    try {
      await navigator.clipboard.writeText(url);
      toast.success("Blog link copied!");

      if (navigator.share) {
        await navigator.share({
          title: blog.title,
          text: blog.excerpt,
          url,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to share");
    }
  };

  // META TAGS (still here, but later we’ll move to server)
  useEffect(() => {
    document.title = blog.metaTitle || blog.title;

    let desc = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!desc) {
      desc = document.createElement("meta");
      desc.setAttribute("name", "description");
      document.head.appendChild(desc);
    }
    desc.setAttribute("content", blog.metaDescription || blog.excerpt);

    let keywords = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
    if (!keywords) {
      keywords = document.createElement("meta");
      keywords.setAttribute("name", "keywords");
      document.head.appendChild(keywords);
    }
    keywords.setAttribute("content", blog.metaKeywords || "");
  }, [blog]);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="blogdetail-wrapper">
      {/* ===== BANNER ===== */}
      <section className="blogdetailpg-banner">
      <div className="blogdetailpg-banner-overlay">
          <div className="blogdetailpg-banner-inner">
            <h1>{blog.title}</h1>

        <p className="blogdetailpg-breadcrumb">
  <Link href="/" className="blogdetailpg-home-link">
    Home
  </Link>

  <span className="blogdetailpg-sep"> &gt; </span>

  <Link href="/blog" className="blogdetailpg-home-link">
    Blogs
  </Link>

  <span className="blogdetailpg-sep"> &gt; </span>

  <span className="blogdetailpg-current">
    {blog.title}
  </span>
</p>
          </div>
        </div>
      </section>

      {/* ===== MAIN LAYOUT ===== */}
      <section className="blogdetail-layout container">

        {/* LEFT CONTENT */}
        <div className="blogdetail-main">

          <div className="blogdetail-hero">
            <img
              src={blog.image?.url || "/images/placeholder.jpg"}
              alt={blog.title}
            />
          </div>

        <div className="blogdetail-header">
  <h1 className="blogdetail-title">{blog.title}</h1>
            <FaShareAlt className="share-icon" onClick={handleShare} />
          </div>

         <div className="blogdetail-meta">
  <div className="meta-left">
    <FaCalendarAlt />
    <span>{formatDate(blog.createdAt)}</span>
  </div>

  <div className="meta-right">
    <FaUser />
    <span>{blog.author}</span>
  </div>
</div>

          <p className="blogdetail-excerpt">
            {blog.excerpt}
          </p>

          <div
            className="blogdetail-content"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="blogdetail-sidebar">

          <h3 className="sidebar-title">
            Explore Other Blogs
          </h3>

    {blogs
  .slice(0, 5) // 👈 limit FIRST
  .map((item) => (
    <Link
      key={item._id}
      href={`/blog/${item.slug}`}
      className="sidebar-item"
    >
      <img
        src={item.image?.url || "/images/placeholder.jpg"}
        alt={item.title}
      />
      <div>
        <p>{item.title}</p>
        <span>{formatDate(item.createdAt)}</span>
      </div>
    </Link>
))}

        </div>

      </section>
    </div>
  );
}