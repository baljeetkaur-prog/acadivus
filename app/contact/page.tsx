import ContactPage from "./ContactPage";
import { getSeo } from "@/lib/getSeo";

// ✅ Dynamic SEO for Contact Page
export async function generateMetadata() {
  const seo = await getSeo("contact");

  return {
    title:
      seo?.title ||
      "Contact Acadivus Group | Study Abroad Consultation & Support",
    description:
      seo?.description ||
      "Get in touch with Acadivus Group for expert guidance on studying abroad, university admissions, visa assistance, and career counselling. We help students achieve global education goals.",
    keywords:
      seo?.keywords ||
      "contact acadivus group, study abroad consultancy, visa assistance contact, university admission help, overseas education support",
  };
}

export default function Page() {
  return <ContactPage />;
}