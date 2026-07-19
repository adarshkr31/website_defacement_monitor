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

    baselineHash: {
      type: String,
      default: "",
    },

    currentHash: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Safe", "Defaced", "Checking", "Unavailable"],
      default: "Safe",
    },

    lastChecked: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate websites for the same user
websiteSchema.index(
  {
    user: 1,
    url: 1,
  },
  {
    unique: true,
  }
);

export default mongoose.model("Website", websiteSchema);