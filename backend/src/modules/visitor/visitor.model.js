const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema(
  {
    path: {
      type: String,
      trim: true,
      default: "/",
      index: true,
    },

    ipAddress: {
      type: String,
      trim: true,
      default: "unknown",
      index: true,
    },

    visitedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const Visitor = mongoose.model("Visitor", visitorSchema);

module.exports = Visitor;