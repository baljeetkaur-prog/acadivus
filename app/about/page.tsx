import AboutPage from "./AboutPage";
import { getSeo } from "@/lib/getSeo";

// ✅ Add this
export async function generateMetadata() {
  const seo = await getSeo("about");

  return {
    title: seo?.title || "About Acadivus Group",
    description:
      seo?.description ||
      "Learn more about Acadivus Group, your trusted study abroad partner helping students with university admissions, visas, and global career opportunities.",
    keywords:
      seo?.keywords ||
      "about acadivus group, study abroad consultants india, overseas education experts, university admission help",
  };
}

export default function Page() {
  return <AboutPage />;
}