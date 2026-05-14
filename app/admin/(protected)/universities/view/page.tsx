"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TiEdit, TiTrash } from "react-icons/ti";
import "./view-universities.css"
import toast from "react-hot-toast";

export default function ViewUniversities() {
  const [universities, setUniversities] = useState<any[]>([]);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  useEffect(() => {
    fetchUniversities();
  }, []);

  const fetchUniversities = async () => {
    try {
      const res = await fetch("/api/universities");
      const data = await res.json();
      setUniversities(Array.isArray(data?.data) ? data.data : []);
    } catch (err) {
      console.error(err);
      setUniversities([]);
    }
  };

  const handleDelete = async () => {
    if (!deleteSlug) return;

    setLoading(true);

    try {
      const res = await fetch(`/api/universities/${deleteSlug}`, {
        method: "DELETE",
      });

      const data = await res.json();

 if (data.success) {
  setUniversities((prev) =>
    prev.filter((u) => u.slug !== deleteSlug)
  );

  toast.success("University deleted successfully");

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
  <div className="view-uni-page">
    <h1>All Universities</h1>

    <div className="uni-list">
      {universities.map((u) => (
        <div key={u._id} className="uni-card">
          {/* LEFT */}
          <div
            className="uni-card-left"
            onClick={() =>
              router.push(`/destinations/${u.slug}`)
            }
          >
            <h3>{u.name}</h3>

            <p className="uni-country">
              {u.country}
            </p>

            {u.excerpt && (
              <p className="uni-excerpt">
                {u.excerpt}
              </p>
            )}
          </div>

          {/* RIGHT */}
          <div className="uni-actions">
            <button
              className="edit-btn"
              onClick={(e) => {
                e.stopPropagation();

                router.push(
                  `/admin/universities/edit/${u.slug}`
                );
              }}
            >
              <TiEdit size={18} />
            </button>

            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                setDeleteSlug(u.slug);
              }}
            >
              <TiTrash size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* MODAL */}
    {deleteSlug && (
      <div
        className="delete-overlay"
        onClick={() =>
          !loading && setDeleteSlug(null)
        }
      >
        <div
          className="delete-modal"
          onClick={(e) => e.stopPropagation()}
        >
          <h3>Delete University?</h3>

          <p>
            This action cannot be undone.
          </p>

          <div className="delete-actions">
            <button
              className="cancel-btn"
              onClick={() => setDeleteSlug(null)}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              className="confirm-delete-btn"
              onClick={handleDelete}
              disabled={loading}
            >
              {loading
                ? "Deleting..."
                : "Delete"}
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}