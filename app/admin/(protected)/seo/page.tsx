"use client";

import { useEffect, useState } from "react";
import "./seo.css";
import toast from "react-hot-toast";

export default function SeoPage() {
  const [page, setPage] = useState("home");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");

  useEffect(() => {
    fetchSeo();
  }, [page]);

  const fetchSeo = async () => {
    const res = await fetch(`/api/seo?page=${page}`);
    const data = await res.json();

    if (data.success && data.data) {
      setTitle(data.data.title || "");
      setDescription(data.data.description || "");
      setKeywords(data.data.keywords || "");
    } else {
      setTitle("");
      setDescription("");
      setKeywords("");
    }
  };

  const handleSave = async () => {
    const res = await fetch("/api/seo", {
      method: "POST",
      body: JSON.stringify({ page, title, description, keywords }),
    });

    const data = await res.json();

   if (data.success) {
  toast.success("SEO settings saved successfully!");
} else {
  toast.error(data.message || "Failed to save SEO settings");
}
  };

return (
  <div className="seo-page">
    <h1>SEO Settings</h1>

    <div className="seo-form-group">
      <label>Select Page</label>

      <select
        value={page}
        onChange={(e) => setPage(e.target.value)}
      >
        <option value="home">Home</option>
        <option value="about">About</option>
        <option value="destinations">Destinations</option>
        <option value="services">Services</option>
        <option value="blog">Blog</option>
        <option value="contact">Contact</option>
        <option value="enquire">Enquire Now</option>
      </select>
    </div>

    <div className="seo-form-group">
      <label>Meta Title</label>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
    </div>

    <div className="seo-form-group">
      <label>Description</label>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
    </div>

    <div className="seo-form-group">
      <label>Keywords</label>

      <input
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
      />
    </div>

    <button onClick={handleSave}>
      Save SEO Settings
    </button>
  </div>
);
}