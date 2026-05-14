"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function UniversityDetails() {
  const { slug } = useParams<{ slug: string }>(); // ✅ FIX
  const [university, setUniversity] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) fetchUniversity();
  }, [slug]);

  const fetchUniversity = async () => {
    try {
      const res = await fetch(`/api/universities/${slug}`); // ✅ FIX
      const data = await res.json();

      if (data.success) {
        setUniversity(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!university) return <p>University not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{university.name}</h1>

      <p><b>Country:</b> {university.country}</p>
      <p><b>Location:</b> {university.location}</p>

      {/* IMAGES */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {university.primaryImage?.url && (
          <img src={university.primaryImage.url} width={200} />
        )}

        {university.secondaryImage?.url && (
          <img src={university.secondaryImage.url} width={200} />
        )}

        {university.logo?.url && (
          <img src={university.logo.url} width={100} />
        )}
      </div>

      {/* DESCRIPTION */}
      <div
        dangerouslySetInnerHTML={{ __html: university.description }}
        style={{ marginTop: "20px" }}
      />

      {/* FAQ */}
      <h3>FAQs</h3>

      {university.faqs?.map((f: any, i: number) => (
        <div key={i} style={{ marginBottom: "10px" }}>
          <b>{f.question}</b>
          <p>{f.answer}</p>
        </div>
      ))}
    </div>
  );
}