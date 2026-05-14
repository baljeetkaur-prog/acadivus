"use client";

import { useState, useRef, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import slugify from "slugify";
import "../../blogs.css";
import toast from "react-hot-toast";

export default function EditBlog() {
  const { slug } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [author, setAuthor] = useState("Admin");
  const [excerpt, setExcerpt] = useState("");

  const [image, setImage] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState<any>(null);

  const imageRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  // =========================
  // FETCH BLOG
  // =========================
  useEffect(() => {
    const fetchBlog = async () => {
      const res = await fetch(`/api/blogs/${slug}`);
      const data = await res.json();

      if (data.success) {
        const b = data.data;

        setTitle(b.title || "");
        setNewSlug(b.slug || "");
        setAuthor(b.author || "Admin");
        setExcerpt(b.excerpt || "");
        setExistingImage(b.image || null);

        if (editorRef.current) {
          editorRef.current.innerHTML = b.content || "";
        }
      }
    };

    if (slug) fetchBlog();
  }, [slug]);

  // =========================
  // SLUG UPDATE
  // =========================
  const handleTitleChange = (value: string) => {
    setTitle(value);

    const generatedSlug = slugify(value, {
      lower: true,
      strict: true,
    });

    setNewSlug(generatedSlug);
  };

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
  // EDITOR
  // =========================
  const exec = (command: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const insertList = (type: "ul" | "ol") => {
    editorRef.current?.focus();
    document.execCommand(
      type === "ul" ? "insertUnorderedList" : "insertOrderedList"
    );
  };

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async () => {
    try {
      setLoading(true);

      let imageData = existingImage;

      // 🔥 if new image uploaded → replace + delete old (handled in API)
      if (image) {
        imageData = await uploadImage(image);
      }

      const content = editorRef.current?.innerHTML || "";

      const res = await fetch(`/api/blogs/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug: newSlug,
          author,
          excerpt,
          content,
          image: imageData,
        }),
      });

      const data = await res.json();

if (data.success) {
  toast.success("Blog updated successfully!");

  router.push("/admin/blogs/view");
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
  <div className="adminblog-page">
    <h1>Edit Blog</h1>

    {/* TITLE */}
    <div className="blog-form-group">
      <label>Blog Title</label>

      <input
        value={title}
        onChange={(e) => handleTitleChange(e.target.value)}
        placeholder="Blog Title"
      />
    </div>

    {/* SLUG */}
    <div className="blog-form-group">
      <label>Slug</label>

      <div className="slug-preview">
        {newSlug || "blog-slug"}
      </div>
    </div>

    {/* AUTHOR */}
    <div className="blog-form-group">
      <label>Author</label>

      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="Author"
      />
    </div>

    {/* EXCERPT */}
    <div className="blog-form-group">
      <label>Short Excerpt</label>

      <input
        value={excerpt}
        onChange={(e) => setExcerpt(e.target.value)}
        placeholder="Excerpt"
      />
    </div>

    {/* IMAGE */}
    <div className="blog-form-group">
      <label>Blog Image</label>

      {existingImage?.url && (
        <div className="blog-preview-wrapper">
          <img
            src={existingImage.url}
            alt="Blog"
            className="blog-image-preview"
          />
        </div>
      )}

      <input
        ref={imageRef}
        type="file"
        accept="image/*"
        onChange={(e) =>
          setImage(e.target.files?.[0] || null)
        }
      />
    </div>

    {/* CONTENT */}
    <h3 className="section-title">Content</h3>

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
      {loading ? "Updating..." : "Update Blog"}
    </button>
  </div>
);
}