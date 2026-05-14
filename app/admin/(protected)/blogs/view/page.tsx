"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TiEdit, TiTrash } from "react-icons/ti";
import "./ViewBlogs.css"; 
import toast from "react-hot-toast";

export default function ViewBlogs() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs");
      const data = await res.json();
      setBlogs(Array.isArray(data?.data) ? data.data : []);
    } catch (err) {
      console.error(err);
      setBlogs([]);
    }
  };

  const handleDelete = async () => {
    if (!deleteSlug) return;

    setLoading(true);

    try {
      const res = await fetch(`/api/blogs/${deleteSlug}`, {
        method: "DELETE",
      });

      const data = await res.json();

if (data.success) {
  setBlogs((prev) =>
    prev.filter((b) => b.slug !== deleteSlug)
  );

  toast.success("Blog deleted successfully");

  setDeleteSlug(null);
} else {
  toast.error(data.message || "Delete failed");
}
   } catch (err) {
  console.error(err);
  toast.error("Something went wrong");
} finally {
      setLoading(false);
    }
  };

  return (
    <div className="adminblog-list-page">
      <h1>All Blogs</h1>

      <div className="adminblog-list">
        {blogs.map((b) => (
          <div
            key={b._id}
            className="adminblog-card"
          >
            {/* LEFT */}
            <div
              className="adminblog-card-left"
              onClick={() =>
                router.push(`/blog/${b.slug}`)
              }
            >
              <h3>{b.title}</h3>

              <p className="adminblog-meta">
                {b.author} •{" "}
                {new Date(b.createdAt).toLocaleDateString()}
              </p>

              {b.excerpt && (
                <p className="adminblog-excerpt">
                  {b.excerpt}
                </p>
              )}
            </div>

            {/* RIGHT */}
            <div className="adminblog-actions">
              <TiEdit
                size={22}
                onClick={(e) => {
                  e.stopPropagation();
                  router.push(`/admin/blogs/edit/${b.slug}`);
                }}
              />

              <TiTrash
                size={22}
                className="delete-icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setDeleteSlug(b.slug);
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* DELETE MODAL */}
      {deleteSlug && (
        <div
          className="adminblog-modal-overlay"
          onClick={() => !loading && setDeleteSlug(null)}
        >
          <div
            className="adminblog-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Delete Blog?</h3>
            <p>This action cannot be undone.</p>

            <div className="adminblog-modal-actions">
              <button
                onClick={() => setDeleteSlug(null)}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={loading}
                className="delete-btn"
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}