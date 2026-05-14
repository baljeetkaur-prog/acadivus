import mongoose from "mongoose";

const FAQSchema = new mongoose.Schema({
  question: String,
  answer: String,
});

const ImageSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const UniversitySchema = new mongoose.Schema(
  {
    country: {
      type: String,
      enum: ["usa", "canada", "uk", "netherlands", "ireland", "france", "poland"],
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      unique: true,
      required: true,
    },

    primaryImage: ImageSchema,

    // 🔥 CHANGED: multiple images now supported
    secondaryImages: [ImageSchema],

    logo: ImageSchema,

    location: String,

    // 🔥 NEW: short card description
    excerpt: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    faqs: [FAQSchema],
  },
  { timestamps: true }
);

export default mongoose.models.University ||
  mongoose.model("University", UniversitySchema);