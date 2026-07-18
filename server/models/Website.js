import mongoose from "mongoose";

const websiteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    websiteName: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Safe", "Defaced", "Checking"],
      default: "Checking",
    },

    baselineHash: {
      type: String,
      default: "",
    },

    currentHash: {
      type: String,
      default: "",
    },

    lastChecked: {
      type: Date,
    },

    lastModified: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Website", websiteSchema);