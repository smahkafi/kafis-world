const mongoose = require("mongoose");

const academicProjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    projectType: {
      type: String,
      enum: ["Academic", "Research", "Final Year Project", "Other"],
      default: "Academic",
    },

    description: {
      type: String,
      default: "",
    },

    technologies: {
      type: [String],
      default: [],
    },

    projectImage: {
      type: String,
      default: "",
    },

    liveUrl: {
      type: String,
      default: "",
    },

    githubUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const educationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      required: true,
      trim: true,
    },

    institution: {
      type: String,
      required: true,
      trim: true,
    },

    institutionLogo: {
      type: String,
      default: "",
    },

    department: {
      type: String,
      default: "",
      trim: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    endDate: {
      type: Date,
      default: null,
    },

    currentlyStudying: {
      type: Boolean,
      default: false,
    },

    description: {
      type: String,
      default: "",
    },

    achievements: {
      type: [String],
      default: [],
    },

    projects: {
      type: [academicProjectSchema],
      default: [],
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

educationSchema.index({ order: 1, startDate: -1 });

const Education = mongoose.model("Education", educationSchema);

module.exports = Education;