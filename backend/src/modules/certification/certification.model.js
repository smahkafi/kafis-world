const mongoose = require("mongoose");

const certificationSchema = new mongoose.Schema(
  {
    courseName: {
      type: String,
      required: true,
      trim: true,
    },

    provider: {
      type: String,
      required: true,
      trim: true,
    },

    instructor: {
      type: String,
      default: "",
      trim: true,
    },

    category: {
      type: String,
      default: "",
      trim: true,
    },

    startDate: {
      type: Date,
      default: null,
    },

    completionDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: ["Completed", "Ongoing"],
      default: "Completed",
    },

    certificateFile: {
      type: String,
      default: "",
    },

    credentialId: {
      type: String,
      default: "",
    },

    verificationUrl: {
      type: String,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
    },

    description: {
      type: String,
      default: "",
    },

    order: {
      type: Number,
      default: 0,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

certificationSchema.index({ order: 1, completionDate: -1 });

const Certification = mongoose.model(
  "Certification",
  certificationSchema
);

module.exports = Certification;