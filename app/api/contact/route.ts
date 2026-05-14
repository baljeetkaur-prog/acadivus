import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Contact from "@/models/Contact";

// ✅ CREATE CONTACT
export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    // ✅ sanitize + normalize input
    const contactData = {
      name: body.name || "",
      email: body.email || "",
      phone: body.phone || "",
      message: body.message || "",
      country: body.country || null, // optional
      source: body.source || "unknown", // track origin
    };

    // ✅ basic validation
    if (!contactData.name || !contactData.email || !contactData.phone) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const contact = await Contact.create(contactData);

    return NextResponse.json({
      success: true,
      data: contact,
    });

  } catch (error) {
    console.error("CONTACT POST ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to save contact" },
      { status: 500 }
    );
  }
}


// ✅ GET ALL CONTACTS
export async function GET() {
  try {
    await connectDB();

    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .lean(); // ✅ faster + cleaner

    return NextResponse.json({
      success: true,
      data: contacts,
    });

  } catch (error) {
    console.error("CONTACT GET ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch contacts" },
      { status: 500 }
    );
  }
}