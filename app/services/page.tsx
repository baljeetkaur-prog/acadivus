import ServicePage from "./ServicePage";
import { getSeo } from "@/lib/getSeo";

// ✅ SEO for Services page
export async function generateMetadata() {
  const seo = await getSeo("services");

  return {
    title:
      seo?.title ||
      "Study Abroad Services | University Admissions, Visa & Guidance | Acadivus Group",
    description:
      seo?.description ||
      "Explore Acadivus Group services including study abroad counselling, university admissions, visa assistance, scholarships, and career guidance for global education.",
    keywords:
      seo?.keywords ||
      "study abroad services, university admission help, visa consultancy, overseas education services, scholarship guidance, study abroad counselling",
  };
}

export default function Page() {
  return <ServicePage />;
}