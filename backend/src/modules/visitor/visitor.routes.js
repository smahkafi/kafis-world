const express = require("express");

const {
  trackPageViewController,
  getPageViewAnalyticsController,
} = require("./visitor.controller");

const router = express.Router();

router.post("/track", trackPageViewController);

router.get("/analytics", getPageViewAnalyticsController);

module.exports = router;