import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Seo from "@/models/Seo";

// GET (fetch by page)
export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page");

    if (!page) {
      const all = await Seo.find();
      return NextResponse.json({ success: true, data: all });
    }

    const seo = await Seo.findOne({ page });

    return NextResponse.json({ success: true, data: seo });
  } catch (err) {
    return NextResponse.json({ success: false });
  }
}

// POST (create or update)
export async function POST(req: Request) {
  try {
    await connectDB();

    const { page, title, description, keywords } = await req.json();

    const seo = await Seo.findOneAndUpdate(
      { page },
      { title, description, keywords },
      { new: true, upsert: true }
    );

    return NextResponse.json({ success: true, data: seo });
  } catch (err) {
    return NextResponse.json({ success: false });
  }
}