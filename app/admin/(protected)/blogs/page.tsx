"use client";

import { useState, useRef } from "react";
import slugify from "slugify";
import "./blogs.css";
import toast from "react-hot-toast";

export default function AddBlogPage() {
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState(""); // ✅ NEW
  const [author, setAuthor] = useState("Admin");
  const [excerpt, setExcerpt] = useState("");

  const [image, setImage] = useState<File | null>(null);

  const imageRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  // ✅ Auto slug generator
  const handleTitleChange = (value: string) => {
    setTitle(value);

    const generatedSlug = slugify(value, {
      lower: true,
      strict: true,
    });

    setSlug(generatedSlug);
  };

  // upload helper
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

      const imageData = image ? await uploadImage(image) : null;

      const content = editorRef.current?.innerHTML || "";

      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug, // ✅ send slug (backend will still validate)
          author,
          excerpt,
          image: imageData,
          content,
        }),
      });

      const data = await res.json();

if (data.success) {
  toast.success("Blog created successfully!");

  setTitle("");
  setSlug("");
  setAuthor("Admin");
  setExcerpt("");
  setImage(null);

  if (editorRef.current) {
    editorRef.current.innerHTML = "";
  }

  if (imageRef.current) {
    imageRef.current.value = "";
  }
} else {
  toast.error(data.message || "Failed to create blog");
}
   } catch (err) {
  console.error(err);
  toast.error("Something went wrong");
} finally {
      setLoading(false);
    }
  };

return (
  <div className="adminblog-page">
    <h1>Add Blog</h1>

    {/* TITLE */}
    <div className="blog-form-group">
      <label>Blog Title</label>

      <input
        placeholder="Blog Title"
        value={title}
        onChange={(e) =>
          handleTitleChange(e.target.value)
        }
      />
    </div>

    {/* SLUG */}
    <div className="blog-form-group">
      <label>Generated Slug</label>

      <p className="slug-preview">
        {slug || "blog-slug-preview"}
      </p>
    </div>

    {/* AUTHOR */}
    <div className="blog-form-group">
      <label>Author Name</label>

      <input
        placeholder="Author Name"
        value={author}
        onChange={(e) =>
          setAuthor(e.target.value)
        }
      />
    </div>

    {/* EXCERPT */}
    <div className="blog-form-group">
      <label>Short Excerpt</label>

      <input
        placeholder="Short Excerpt"
        value={excerpt}
        onChange={(e) =>
          setExcerpt(e.target.value)
        }
      />
    </div>

    {/* IMAGE */}
    <div className="blog-form-group">
      <label>Featured Image</label>

      <input
        ref={imageRef}
        type="file"
        accept="image/*"
        onChange={(e) =>
          setImage(e.target.files?.[0] || null)
        }
      />

      {image && (
        <div className="blog-preview-wrapper">
          <img
            src={URL.createObjectURL(image)}
            alt="Preview"
            className="blog-image-preview"
          />

          <button
            type="button"
            className="remove-blog-image-btn"
            onClick={() => {
              setImage(null);

              if (imageRef.current) {
                imageRef.current.value = "";
              }
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>

    {/* CONTENT */}
    <h3 className="section-title">
      Content
    </h3>

    {/* TOOLBAR */}
    <div className="adminblog-toolbar">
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

          if (url)
            exec("createLink", url);
        }}
      >
        Link
      </button>

      <button
        onClick={() => insertList("ul")}
      >
        UL
      </button>

      <button
        onClick={() => insertList("ol")}
      >
        OL
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "p")
        }
      >
        P
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "h1")
        }
      >
        H1
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "h2")
        }
      >
        H2
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "h3")
        }
      >
        H3
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "h4")
        }
      >
        H4
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "h5")
        }
      >
        H5
      </button>

      <button
        onClick={() =>
          exec("formatBlock", "h6")
        }
      >
        H6
      </button>
    </div>

    {/* EDITOR */}
    <div
      ref={editorRef}
      contentEditable
      suppressContentEditableWarning
      className="adminblog-editor"
    />

    {/* SUBMIT */}
    <button
      className="blog-submit-btn"
      onClick={handleSubmit}
      disabled={loading}
    >
      {loading
        ? "Uploading..."
        : "Create Blog"}
    </button>
  </div>
);
}