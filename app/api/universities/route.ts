import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import slugify from "slugify";

/**
 * CREATE UNIVERSITY
 */
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    // 🔥 generate slug from name
    let slug = slugify(body.name, {
      lower: true,
      strict: true,
    });

    // 🔥 ensure unique slug
    const existingSlug = await University.findOne({ slug });

    if (existingSlug) {
      slug = `${slug}-${Date.now()}`;
    }

    // 🔥 auto excerpt fallback (if not provided)
    const excerpt =
      body.excerpt?.trim() ||
      (body.description
        ? body.description.replace(/<[^>]+>/g, "").slice(0, 140)
        : "");

    const university = await University.create({
      ...body,
      slug,
      excerpt,
      secondaryImages: body.secondaryImages || [],
    });

    return NextResponse.json({
      success: true,
      message: "University created successfully",
      data: university,
    });
  } catch (error: any) {
    console.error("CREATE UNIVERSITY ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create university",
        error: error.message,
      },
      { status: 500 }
    );
  }
}

/**
 * GET ALL UNIVERSITIES
 * Optional: filter by country ?country=usa
 */
export async function GET(req: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const country = searchParams.get("country");
    const exclude = searchParams.get("exclude"); // 🔥 add this

    let filter: any = {};

    if (country) {
      filter.country = country;
    }

    // 🔥 exclude current university
    if (exclude) {
      filter._id = { $ne: exclude };
    }

    const universities = await University.find(filter).sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      data: universities,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch universities" },
      { status: 500 }
    );
  }
}