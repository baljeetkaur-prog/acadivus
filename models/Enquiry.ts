import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema(
  {
    fullName: String,
    email: String,
    phone: String,
    education: String,
    country: String,
    address: String,
    message: String,
  },
  { timestamps: true }
);

export default mongoose.models.Enquiry ||
  mongoose.model("Enquiry", EnquirySchema);