const mongoose = require("mongoose");

const blogSectionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },

    paragraph: {
      type: String,
      trim: true,
    },

    listItems: [
      {
        type: String,
        trim: true,
      },
    ],
  },
  {
    _id: false,
  }
);

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
    },

    excerpt: {
      type: String,
      required: true,
      trim: true,
    },

    sections: [blogSectionSchema],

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

    publishDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Blog = mongoose.model("Blog", blogSchema);

module.exports = Blog;