import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import slugify from "slugify";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    let slug = slugify(body.title, {
      lower: true,
      strict: true,
    });

    const existing = await Blog.findOne({ slug });

    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }

    const excerpt =
      body.excerpt?.trim() ||
      (body.content
        ? body.content.replace(/<[^>]+>/g, "").slice(0, 140)
        : "");

    const blog = await Blog.create({
      ...body,
      slug,
      excerpt,
    });

    return NextResponse.json({
      success: true,
      message: "Blog created successfully",
      data: blog,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to create blog",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const blogs = await Blog.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: blogs,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}