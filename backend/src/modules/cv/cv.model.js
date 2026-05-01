const mongoose = require("mongoose");

const cvSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "TECH_SUPPORT",
        "BUSINESS_ANALYST",
        "PRODUCT_MANAGER",
        "WEB_DEVELOPER",
      ],
      required: true,
      unique: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("CV", cvSchema);