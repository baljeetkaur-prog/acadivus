import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import DestinationDetailClient from "./DestinationDetailClient";
import { notFound } from "next/navigation";
export async function generateMetadata({ params }: any) {
  const { slug } = await params;

  await connectDB();

  const university: any = await University.findOne({ slug }).lean();

  if (!university) {
    return {
      title: "University Not Found",
    };
  }

  return {
    title: `${university.name} | Study Abroad | Acadivus`,
    description:
      university.excerpt ||
      `Explore ${university.name} for study abroad opportunities.`,
    keywords: `${university.name}, study abroad, ${university.country}, universities`,
  };
}

export default async function Page({ params }: any) {
  const { slug } = await params;

  if (!slug) return notFound();

  await connectDB();

  const universityData = await University.findOne({ slug }).lean();
  if (!universityData) return notFound();

  const similarData = await University.find({
    country: universityData.country,
    slug: { $ne: slug },
  })
    .limit(5) // ✅ match blog logic
    .lean();

  return (
    <DestinationDetailClient
      university={JSON.parse(JSON.stringify(universityData))}
      similarUniversities={JSON.parse(JSON.stringify(similarData))}
    />
  );
}