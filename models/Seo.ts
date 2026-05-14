import mongoose, { Schema, models, model } from "mongoose";

const SeoSchema = new Schema(
  {
    page: {
      type: String,
      required: true,
      unique: true, // one record per page
    },
    title: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      default: "",
    },
    keywords: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Seo = models.Seo || model("Seo", SeoSchema);

export default Seo;