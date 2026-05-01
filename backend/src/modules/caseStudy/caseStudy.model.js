const mongoose = require("mongoose");

const caseStudySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      trim: true,
    },

    image: {
      type: String,
    },

    overview: {
      type: String,
      required: true,
    },

    problem: {
      type: String,
      required: true,
    },

    solutions: [
      {
        title: String,
        description: String,
      },
    ],

    results: {
      type: String,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    order: {
      type: Number,
      default: 0,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },

    slug: {
      type: String,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

const CaseStudy = mongoose.model("CaseStudy", caseStudySchema);

module.exports = CaseStudy;