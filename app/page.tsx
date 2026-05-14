import AboutSection from "./components/AboutSection";
import BlogSection from "./components/BlogSection";
import Carousel from "./components/Carousel";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FaqSection";
import Numbers from "./components/Numbers";
import Testimonial from "./components/Testimonial";
import TopHighlights from "./components/TopHighlights";
import UniversitiesSection from "./components/UniversitiesSection";

// ✅ ADD THIS
export async function generateMetadata() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_URL}/api/seo?page=home`,
      { cache: "no-store" }
    );

    const data = await res.json();
    const seo = data.data;

    return {
      title: seo?.title || "Acadivus Group",
      description: seo?.description || "",
      keywords: seo?.keywords || "",
    };
  } catch (err) {
    return {
      title: "Acadivus Group",
      description: "",
    };
  }
}

export default function Home() {
  return (
    <main>
      <Carousel />
      <TopHighlights />
      <AboutSection />
      <UniversitiesSection />
      <Numbers />
      {/* <Testimonial /> */}
      <FAQSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}