"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import "../../universities.css";
import toast from "react-hot-toast";

const COUNTRIES = [
  "usa",
  "canada",
  "uk",
  "netherlands",
  "ireland",
  "france",
  "poland",
];

export default function EditUniversity() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [country, setCountry] = useState("");
  const [name, setName] = useState("");
  const [deletedImages, setDeletedImages] = useState<string[]>([]);
  const [location, setLocation] = useState("");

  const [primaryImage, setPrimaryImage] = useState<File | null>(null);
  const [secondaryImages, setSecondaryImages] = useState<any[]>([]);
  const [logo, setLogo] = useState<File | null>(null);
  const [excerpt, setExcerpt] = useState("");

  const [existingImages, setExistingImages] = useState<any>({});

  const primaryRef = useRef<HTMLInputElement>(null);
  const secondaryRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);

  const [faqs, setFaqs] = useState([{ question: "", answer: "" }]);

  const editorRef = useRef<HTMLDivElement>(null);

  // =========================
  // FETCH DATA
  // =========================
  useEffect(() => {
    const fetchUniversity = async () => {
      const res = await fetch(`/api/universities/${id}`);
      const data = await res.json();

      if (data.success) {
        const u = data.data;

        setCountry(u.country || "");
        setName(u.name || "");
        setLocation(u.location || "");
        setExcerpt(u.excerpt || "");
        setFaqs(u.faqs?.length ? u.faqs : [{ question: "", answer: "" }]);

        setSecondaryImages(u.secondaryImages || []);

        setExistingImages({
          primaryImage: u.primaryImage,
          secondaryImages: u.secondaryImages || [],
          logo: u.logo,
        });

        if (editorRef.current) {
          editorRef.current.innerHTML = u.description || "";
        }
      }
    };

    if (id) fetchUniversity();
  }, [id]);

  // =========================
  // UPLOAD
  // =========================
  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    return {
      url: data.url,
      public_id: data.public_id,
    };
  };

  // =========================
  // EDITOR HELPERS
  // =========================
  const focusEditor = () => editorRef.current?.focus();

  const insertList = (type: "ul" | "ol") => {
    focusEditor();
    document.execCommand(
      type === "ul" ? "insertUnorderedList" : "insertOrderedList"
    );
  };

  const exec = (command: string, value?: string) => {
    focusEditor();
    document.execCommand(command, false, value);
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async () => {
    try {
      setLoading(true);

      let primaryImageData = existingImages.primaryImage;
      let logoData = existingImages.logo;

      // 🔥 FIX: only existing secondary images (not from original snapshot)
      let secondaryImageData = [...secondaryImages];

      if (primaryImage) {
        primaryImageData = await uploadImage(primaryImage);
      }

      if (logo) {
        logoData = await uploadImage(logo);
      }

      // 🔥 FIX: upload ONLY files (not objects)
      const filesToUpload = secondaryImages.filter(
        (img) => img instanceof File
      );

      if (filesToUpload.length > 0) {
        const uploaded = await Promise.all(
          filesToUpload.map((file) => uploadImage(file))
        );

        // remove File objects, keep existing objects
        const existingOnly = secondaryImages.filter(
          (img) => !(img instanceof File)
        );

        secondaryImageData = [...existingOnly, ...uploaded];
      }

      const description = editorRef.current?.innerHTML || "";

      const res = await fetch(`/api/universities/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country,
          name,
          location,
          excerpt,
          description,
          faqs,
          primaryImage: primaryImageData,
          logo: logoData,
          secondaryImages: secondaryImageData,
          deletedImages,
        }),
      });

      const data = await res.json();

if (data.success) {
  toast.success("University updated successfully!");

  router.push("/admin/universities/view");
} else {
  toast.error(data.message || "Update failed");
}
 } catch (err) {
  console.error(err);
  toast.error("Update failed");
} finally {
      setLoading(false);
    }
  };

return (
  <div className="uni-page">
    <h1>Edit University</h1>

    {/* COUNTRY */}
    <div className="form-group">
      <label>Country</label>

      <select
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      >
        <option value="">Select Country</option>

        {COUNTRIES.map((c) => (
          <option key={c} value={c}>
            {c.toUpperCase()}
          </option>
        ))}
      </select>
    </div>

    {/* NAME */}
    <div className="form-group">
      <label>University Name</label>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="University Name"
      />
    </div>

    {/* LOCATION */}
    <div className="form-group">
      <label>Location</label>

      <input
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location"
      />
    </div>

    {/* EXCERPT */}
    <div className="form-group">
      <label>Short Excerpt</label>

      <input
        value={excerpt}
        onChange={(e) => setExcerpt(e.target.value)}
        placeholder="Short Excerpt"
      />
    </div>

    {/* PRIMARY IMAGE */}
    <div className="form-group">
      <label>Primary Image</label>

      {existingImages.primaryImage?.url && (
        <div className="preview-wrapper">
          <img
            src={existingImages.primaryImage.url}
            className="image-preview"
          />
        </div>
      )}

      <input
        ref={primaryRef}
        type="file"
        accept="image/*"
        onChange={(e) =>
          setPrimaryImage(e.target.files?.[0] || null)
        }
      />
    </div>

    {/* SECONDARY IMAGES */}
    <div className="form-group">
      <label>Secondary Images</label>

      <input
        ref={secondaryRef}
        type="file"
        multiple
        accept="image/*"
        onChange={(e) =>
          setSecondaryImages((prev) => [
            ...prev,
            ...Array.from(e.target.files || []),
          ])
        }
      />

      <div className="secondary-preview-grid">
        {secondaryImages.map((img, i) => (
          <div key={i} className="preview-wrapper">
            <img
              src={
                img instanceof File
                  ? URL.createObjectURL(img)
                  : img.url
              }
              className="image-preview"
            />

            {/* REMOVE */}
            <button
              type="button"
              className="remove-image-btn"
              onClick={() => {
                const image = secondaryImages[i];

                if (image?.public_id) {
                  setDeletedImages((prev) => [
                    ...prev,
                    image.public_id,
                  ]);
                }

                setSecondaryImages((prev) =>
                  prev.filter((_, index) => index !== i)
                );
              }}
            >
              ×
            </button>

            {/* REPLACE */}
            <input
              type="file"
              accept="image/*"
              style={{ marginTop: "8px" }}
              onChange={async (e) => {
                const file = e.target.files?.[0];

                if (!file) return;

                const oldImage = secondaryImages[i];

                const uploaded = await uploadImage(file);

                if (oldImage?.public_id) {
                  setDeletedImages((prev) => {
                    if (prev.includes(oldImage.public_id))
                      return prev;

                    return [...prev, oldImage.public_id];
                  });
                }

                setSecondaryImages((prev) => {
                  const updated = [...prev];
                  updated[i] = uploaded;
                  return updated;
                });
              }}
            />
          </div>
        ))}
      </div>
    </div>

    {/* LOGO */}
    <div className="form-group">
      <label>Logo</label>

      {existingImages.logo?.url && (
        <div className="preview-wrapper">
          <img
            src={existingImages.logo.url}
            className="logo-preview"
          />
        </div>
      )}

      <input
        ref={logoRef}
        type="file"
        accept="image/*"
        onChange={(e) =>
          setLogo(e.target.files?.[0] || null)
        }
      />
    </div>

    {/* FAQ */}
    <h3 className="section-title">FAQs</h3>

    {faqs.map((faq, i) => (
      <div key={i} className="faq-box">
        <label>Question</label>

        <input
          value={faq.question}
          onChange={(e) => {
            const updated = [...faqs];
            updated[i].question = e.target.value;
            setFaqs(updated);
          }}
          placeholder="Question"
        />

        <label>Answer</label>

        <input
          value={faq.answer}
          onChange={(e) => {
            const updated = [...faqs];
            updated[i].answer = e.target.value;
            setFaqs(updated);
          }}
          placeholder="Answer"
        />
      </div>
    ))}

    <button
      className="add-faq-btn"
      onClick={() =>
        setFaqs([
          ...faqs,
          { question: "", answer: "" },
        ])
      }
    >
      + Add FAQ
    </button>

    {/* DESCRIPTION */}
    <h3 className="section-title">Description</h3>

    <div className="toolbar">
      <button onClick={() => exec("bold")}>
        <b>B</b>
      </button>

      <button onClick={() => exec("italic")}>
        <i>I</i>
      </button>

      <button onClick={() => exec("underline")}>
        <u>U</u>
      </button>

      <button
        onClick={() => {
          const url = prompt("Enter URL");

          if (url) exec("createLink", url);
        }}
      >
        Link
      </button>

      <button onClick={() => insertList("ul")}>
        UL
      </button>

      <button onClick={() => insertList("ol")}>
        OL
      </button>

      <button onClick={() => exec("formatBlock", "p")}>
        P
      </button>

      <button onClick={() => exec("formatBlock", "h1")}>
        H1
      </button>

      <button onClick={() => exec("formatBlock", "h2")}>
        H2
      </button>

      <button onClick={() => exec("formatBlock", "h3")}>
        H3
      </button>

      <button onClick={() => exec("formatBlock", "h4")}>
        H4
      </button>

      <button onClick={() => exec("formatBlock", "h5")}>
        H5
      </button>

      <button onClick={() => exec("formatBlock", "h6")}>
        H6
      </button>
    </div>

    <div
      ref={editorRef}
      contentEditable
      suppressContentEditableWarning
      className="editor-box"
    />

    <button
      className="create-btn"
      onClick={handleSubmit}
      disabled={loading}
    >
      {loading ? "Updating..." : "Update University"}
    </button>
  </div>
);
}