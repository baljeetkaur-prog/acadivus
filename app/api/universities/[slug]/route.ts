import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import University from "@/models/University";
import cloudinary from "@/lib/cloudinary";

/**
 * GET UNIVERSITY BY SLUG
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();

    const { slug } = await params;

    const university = await University.findOne({ slug });

    if (!university) {
      return NextResponse.json(
        { success: false, message: "University not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: university,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching university" },
      { status: 500 }
    );
  }
}

/**
 * UPDATE UNIVERSITY BY SLUG
 */
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();

    const { slug } = await params;
    const body = await req.json();

    const existing = await University.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "University not found" },
        { status: 404 }
      );
    }

        // =========================
    // 🔥 DELETE PRIMARY IMAGE (only if replaced)
    // =========================
    if (
      body.primaryImage?.public_id &&
      existing.primaryImage?.public_id &&
      body.primaryImage.public_id !== existing.primaryImage.public_id
    ) {
      await cloudinary.uploader.destroy(existing.primaryImage.public_id)
        .catch(err => console.error("Failed to delete old primary image:", err));
    }

    // =========================
    // 🔥 DELETE LOGO (only if replaced)
    // =========================
    if (
      body.logo?.public_id &&
      existing.logo?.public_id &&
      body.logo.public_id !== existing.logo.public_id
    ) {
      await cloudinary.uploader.destroy(existing.logo.public_id)
        .catch(err => console.error("Failed to delete old logo:", err));
    }

    // =========================
    // 🔥 DELETE SECONDARY IMAGES
    // =========================
 if (Array.isArray(body.deletedImages) && body.deletedImages.length > 0) {
  const toDelete = body.deletedImages.filter(Boolean);

  await Promise.all(
    toDelete.map(async (public_id: string) => {
      // extra safety: ensure it actually exists in DB
      const existsInDb =
        existing.primaryImage?.public_id === public_id ||
        existing.logo?.public_id === public_id ||
        existing.secondaryImages?.some(
          (img: any) => img.public_id === public_id
        );

      if (existsInDb) {
        await cloudinary.uploader.destroy(public_id).catch((err) => {
          console.error("Cloudinary delete failed:", err);
        });
      }
    })
  );
}

    // =========================
    // 🔥 CLEAN UPDATE (NO SPREAD BODY)
    // =========================
    const updated = await University.findOneAndUpdate(
      { slug },
      {
        $set: {
          country: body.country,
          name: body.name,
          location: body.location,
          excerpt: body.excerpt,
          description: body.description,
          faqs: body.faqs,

          primaryImage: body.primaryImage ?? existing.primaryImage,
          logo: body.logo ?? existing.logo,
          secondaryImages:
            body.secondaryImages ?? existing.secondaryImages,
        },
      },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Error updating university" },
      { status: 500 }
    );
  }
}
/**
 * DELETE UNIVERSITY BY SLUG
 */
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();

    const { slug } = await params;

    const university = await University.findOne({ slug });

    if (!university) {
      return NextResponse.json(
        { success: false, message: "University not found" },
        { status: 404 }
      );
    }

    // 🔥 DELETE CLOUDINARY IMAGES
    const imagesToDelete = [
      university.primaryImage?.public_id,
      university.logo?.public_id,
      ...(university.secondaryImages || []).map((img: any) => img.public_id),
    ];

    await Promise.all(
      imagesToDelete
        .filter(Boolean)
        .map((id) => cloudinary.uploader.destroy(id))
    );

    // delete from DB
    await University.findOneAndDelete({ slug });

    return NextResponse.json({
      success: true,
      message: "University deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error deleting university" },
      { status: 500 }
    );
  }
}