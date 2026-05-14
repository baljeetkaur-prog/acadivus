import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { notFound } from "next/navigation";
import BlogDetailClient from "./BlogDetailClient";
import "./BlogDetail.css";

export default async function BlogDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  if (!slug) return notFound();

  await connectDB();

  const blogData = await Blog.findOne({ slug }).lean();
  if (!blogData) return notFound();

  const blog = JSON.parse(JSON.stringify(blogData));

  const blogsData = await Blog.find({ slug: { $ne: slug } })
    .limit(5)
    .lean();

  const blogs = blogsData.map((b: any) =>
    JSON.parse(JSON.stringify(b))
  );

  return <BlogDetailClient blog={blog} blogs={blogs} />;
}