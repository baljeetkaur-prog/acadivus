import BlogPage from "./BlogPage";
import { getSeo } from "@/lib/getSeo";

// ✅ SEO for Blog Listing Page
export async function generateMetadata() {
  const seo = await getSeo("blog");

  return {
    title:
      seo?.title ||
      "Study Abroad Blogs | Tips, Guides & Visa Updates | Acadivus Group",
    description:
      seo?.description ||
      "Read expert blogs on studying abroad, university admissions, visa processes, scholarships, and global education tips from Acadivus Group.",
    keywords:
      seo?.keywords ||
      "study abroad blogs, visa guides, overseas education tips, university admission blogs, scholarship updates, study abroad articles",
  };
}

export default function Page() {
  return <BlogPage />;
}