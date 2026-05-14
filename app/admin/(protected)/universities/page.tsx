"use client";

import { useState, useRef } from "react";
import "./universities.css";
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

export default function AddUniversity() {
  const [loading, setLoading] = useState(false);

  const [country, setCountry] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [excerpt, setExcerpt] = useState("");

  const [primaryImage, setPrimaryImage] = useState<File | null>(null);
  const [secondaryImages, setSecondaryImages] = useState<FileList | null>(null);
  const [logo, setLogo] = useState<File | null>(null);

  const primaryRef = useRef<HTMLInputElement>(null);
  const secondaryRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);
  const [primaryPreview, setPrimaryPreview] = useState("");
const [logoPreview, setLogoPreview] = useState("");
const [secondaryPreviews, setSecondaryPreviews] = useState<string[]>([]);

  const [faqs, setFaqs] = useState([{ question: "", answer: "" }]);

  const editorRef = useRef<HTMLDivElement>(null);

  // upload helper
  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!data.success) {
  toast.error(data.message || "Failed to create university");
  return;
}

    return {
      url: data.url,
      public_id: data.public_id,
    };
  };

  const exec = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const insertList = (type: "ul" | "ol") => {
    editorRef.current?.focus();
    document.execCommand(
      type === "ul" ? "insertUnorderedList" : "insertOrderedList",
      false
    );
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      // primary
      const primaryImageData = primaryImage
        ? await uploadImage(primaryImage)
        : null;

      // 🔥 MULTIPLE secondary images
      const secondaryImagesData = secondaryImages
        ? await Promise.all(
            Array.from(secondaryImages).map((file) => uploadImage(file))
          )
        : [];

      const logoData = logo ? await uploadImage(logo) : null;

      const description = editorRef.current?.innerHTML || "";

      const res = await fetch("/api/universities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          country,
          name,
          location,
          excerpt,
          primaryImage: primaryImageData,
          secondaryImages: secondaryImagesData,
          logo: logoData,
          faqs,
          description,
        }),
      });

      const data = await res.json();

   if (data.success) {
  toast.success("University created successfully!");

        setCountry("");
        setName("");
        setLocation("");
        setExcerpt("");

        setPrimaryImage(null);
        setSecondaryImages(null);
        setLogo(null);
        setPrimaryPreview("");
setSecondaryPreviews([]);
setLogoPreview("");

        setFaqs([{ question: "", answer: "" }]);

        if (editorRef.current) {
          editorRef.current.innerHTML = "";
        }

        if (primaryRef.current) primaryRef.current.value = "";
        if (secondaryRef.current) secondaryRef.current.value = "";
        if (logoRef.current) logoRef.current.value = "";
      }
  } catch (err) {
  console.error(err);
  toast.error("Something went wrong!");
}finally {
      setLoading(false);
    }
  };

  return (
    <div className="uni-page">
      <h1>Add University</h1>

      {/* COUNTRY */}
<div className="form-group">
  <label>Country</label>
  <select value={country} onChange={(e) => setCountry(e.target.value)}>
    <option value="">Select Country</option>
    {COUNTRIES.map((c) => (
      <option key={c} value={c}>
        {c.toUpperCase()}
      </option>
    ))}
  </select>
</div>

<div className="form-group">
  <label>University Name</label>
  <input
    placeholder="University Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
  />
</div>

<div className="form-group">
  <label>Location</label>
  <input
    placeholder="Location"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
  />
</div>

<div className="form-group">
  <label>Short Excerpt</label>
  <input
    placeholder="Short Excerpt (for cards)"
    value={excerpt}
    onChange={(e) => setExcerpt(e.target.value)}
  />
</div>

<div className="form-group">
  <label>Primary Image</label>

  <input
    ref={primaryRef}
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0] || null;

      setPrimaryImage(file);

      if (file) {
        setPrimaryPreview(URL.createObjectURL(file));
      }
    }}
  />

  {primaryPreview && (
    <div className="preview-wrapper">
      <img
        src={primaryPreview}
        alt="Primary Preview"
        className="image-preview"
      />

      <button
        type="button"
        className="remove-image-btn"
        onClick={() => {
          setPrimaryImage(null);
          setPrimaryPreview("");

          if (primaryRef.current) {
            primaryRef.current.value = "";
          }
        }}
      >
        ×
      </button>
    </div>
  )}
</div>

<div className="form-group">
  <label>Secondary Images</label>

  <input
    ref={secondaryRef}
    type="file"
    multiple
    accept="image/*"
    onChange={(e) => {
      const files = e.target.files || null;

      setSecondaryImages(files);

      if (files) {
        const previews = Array.from(files).map((file) =>
          URL.createObjectURL(file)
        );

        setSecondaryPreviews(previews);
      }
    }}
  />

  <div className="secondary-preview-grid">
    {secondaryPreviews.map((img, i) => (
      <div key={i} className="preview-wrapper">
        <img
          src={img}
          alt="Secondary Preview"
          className="image-preview"
        />

        <button
          type="button"
          className="remove-image-btn"
          onClick={() => {
            const updatedPreviews = secondaryPreviews.filter(
              (_, index) => index !== i
            );

            setSecondaryPreviews(updatedPreviews);

            if (secondaryImages) {
              const dt = new DataTransfer();

              Array.from(secondaryImages)
                .filter((_, index) => index !== i)
                .forEach((file) => dt.items.add(file));

              setSecondaryImages(dt.files);
            }

            if (
              secondaryImages &&
              secondaryImages.length === 1 &&
              secondaryRef.current
            ) {
              secondaryRef.current.value = "";
            }
          }}
        >
          ×
        </button>
      </div>
    ))}
  </div>
</div>

<div className="form-group">
  <label>Logo</label>

  <input
    ref={logoRef}
    type="file"
    accept="image/*"
    onChange={(e) => {
      const file = e.target.files?.[0] || null;

      setLogo(file);

      if (file) {
        setLogoPreview(URL.createObjectURL(file));
      }
    }}
  />

  {logoPreview && (
    <div className="preview-wrapper">
      <img
        src={logoPreview}
        alt="Logo Preview"
        className="logo-preview"
      />

      <button
        type="button"
        className="remove-image-btn"
        onClick={() => {
          setLogo(null);
          setLogoPreview("");

          if (logoRef.current) {
            logoRef.current.value = "";
          }
        }}
      >
        ×
      </button>
    </div>
  )}
</div>

      {/* FAQ */}
      <h3>FAQs</h3>

{faqs.map((faq, i) => (
  <div key={i} className="faq-box">
    <label>Question</label>
    <input
      placeholder="Question"
      value={faq.question}
      onChange={(e) => {
        const updated = [...faqs];
        updated[i].question = e.target.value;
        setFaqs(updated);
      }}
    />

    <label>Answer</label>
    <input
      placeholder="Answer"
      value={faq.answer}
      onChange={(e) => {
        const updated = [...faqs];
        updated[i].answer = e.target.value;
        setFaqs(updated);
      }}
    />
  </div>
))}

   <button className="add-faq-btn" onClick={() => setFaqs([...faqs, { question: "", answer: "" }])}>
  + Add FAQ
</button>

      {/* DESCRIPTION EDITOR */}
      <h3>Description</h3>

     <div className="toolbar">
  <button onClick={() => exec("bold")}><b>B</b></button>
  <button onClick={() => exec("italic")}><i>I</i></button>
  <button onClick={() => exec("underline")}><u>U</u></button>

  <button
    onClick={() => {
      const url = prompt("Enter URL");
      if (url) exec("createLink", url);
    }}
  >
    Link
  </button>

  <button onClick={() => insertList("ul")}>UL</button>
  <button onClick={() => insertList("ol")}>OL</button>

  <button onClick={() => exec("formatBlock", "p")}>P</button>
  <button onClick={() => exec("formatBlock", "h1")}>H1</button>
  <button onClick={() => exec("formatBlock", "h2")}>H2</button>
  <button onClick={() => exec("formatBlock", "h3")}>H3</button>
  <button onClick={() => exec("formatBlock", "h4")}>H4</button>
  <button onClick={() => exec("formatBlock", "h5")}>H5</button>
  <button onClick={() => exec("formatBlock", "h6")}>H6</button>
</div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        className="editor-box"
        style={{
          minHeight: "300px",
          border: "1px solid #ddd",
          padding: "15px",
          borderRadius: "8px",
          outline: "none",
        }}
      />

   <button
  className="create-btn"
  onClick={handleSubmit}
  disabled={loading}
>
  {loading ? "Uploading..." : "Create University"}
</button>
    </div>
  );
}