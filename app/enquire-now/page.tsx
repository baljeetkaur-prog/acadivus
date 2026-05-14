import EnquireNow from "./EnquireNow";
import { getSeo } from "@/lib/getSeo";

// ✅ Dynamic SEO for Enquire Page
export async function generateMetadata() {
  const seo = await getSeo("enquire");

  return {
    title:
      seo?.title ||
      "Enquire Now | Study Abroad Consultants - Acadivus Group Admissions Help",
    description:
      seo?.description ||
      "Enquire now with Acadivus Group for expert guidance on studying abroad. Get help with university admissions, visa processing, scholarships, and career counselling for UK, USA, Canada, and other top destinations.",
    keywords:
      seo?.keywords ||
      "enquire study abroad, acadivus group enquiry, university admission enquiry, visa consultancy enquiry, study abroad help, overseas education support, study in uk enquiry",
  };
}

export default function Page() {
  return <EnquireNow />;
}