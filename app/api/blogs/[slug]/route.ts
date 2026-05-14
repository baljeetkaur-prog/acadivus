import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import cloudinary from "@/lib/cloudinary";

/**
 * GET BLOG BY SLUG
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();

    const { slug } = await params;

    const blog = await Blog.findOne({ slug });

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: blog,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching blog" },
      { status: 500 }
    );
  }
}

/**
 * DELETE BLOG BY SLUG
 */
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();

    const { slug } = await params;

    const blog = await Blog.findOne({ slug });

    if (!blog) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    // 🔥 DELETE IMAGE FROM CLOUDINARY
    if (blog.image?.public_id) {
      await cloudinary.uploader
        .destroy(blog.image.public_id)
        .catch((err: any) => {
          console.error("Cloudinary delete failed:", err);
        });
    }

    // 🔥 DELETE FROM DB
    await Blog.findOneAndDelete({ slug });

    return NextResponse.json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Error deleting blog" },
      { status: 500 }
    );
  }
}
/**
 * UPDATE BLOG
 */
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();

    const { slug } = await params;
    const body = await req.json();

    const existing = await Blog.findOne({ slug });

    if (!existing) {
      return NextResponse.json(
        { success: false, message: "Blog not found" },
        { status: 404 }
      );
    }

    // 🔥 DELETE OLD IMAGE IF REPLACED
    if (
      body.image?.public_id &&
      existing.image?.public_id &&
      body.image.public_id !== existing.image.public_id
    ) {
      await cloudinary.uploader
        .destroy(existing.image.public_id)
        .catch((err: any) =>
          console.error("Cloudinary delete failed:", err)
        );
    }

    const updated = await Blog.findOneAndUpdate(
      { slug },
      {
        $set: {
          title: body.title,
          slug: body.slug,
          author: body.author,
          excerpt: body.excerpt,
          content: body.content,
          image: body.image ?? existing.image,
        },
      },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { success: false, message: "Error updating blog" },
      { status: 500 }
    );
  }
}