import { Suspense } from "react";
import DestinationsPage from "./DestinationsPage";
import { getSeo } from "@/lib/getSeo";

// SEO stays SAME
export async function generateMetadata() {
  const seo = await getSeo("destinations");

  return {
    title:
      seo?.title ||
      "Study Abroad Destinations & Universities | UK, USA, Canada & More",
    description:
      seo?.description ||
      "Explore top study abroad destinations and universities with Acadivus Group. Find the best options in UK, USA, Canada, Australia, and more with expert guidance.",
    keywords:
      seo?.keywords ||
      "study abroad destinations, universities abroad, study in UK, study in USA, study in Canada, overseas universities list, international education options",
  };
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DestinationsPage />
    </Suspense>
  );
}