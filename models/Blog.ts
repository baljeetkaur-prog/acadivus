import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
  url: String,
  public_id: String,
});

const BlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    slug: {
      type: String,
      unique: true,
      required: true,
    },

    excerpt: {
      type: String,
      default: "",
    },

    content: {
      type: String, // HTML from editor
      default: "",
    },

    image: ImageSchema,

    author: {
      type: String,
      default: "Admin",
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Blog ||
  mongoose.model("Blog", BlogSchema);