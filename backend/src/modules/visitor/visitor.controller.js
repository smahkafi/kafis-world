const {
  trackPageView,
  getPageViewAnalytics,
} = require("./visitor.service");

const trackPageViewController = async (req, res) => {
  try {
    const pageView = await trackPageView({
      path: req.body.path,
    });

    res.status(201).json({
      success: true,
      message: "Page view tracked successfully",
      data: pageView,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Page view tracking failed",
      error: error.message,
    });
  }
};

const getPageViewAnalyticsController = async (req, res) => {
  try {
    const analytics = await getPageViewAnalytics();

    res.status(200).json({
      success: true,
      message: "Page view analytics fetched successfully",
      data: analytics,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Page view analytics fetch failed",
      error: error.message,
    });
  }
};

module.exports = {
  trackPageViewController,
  getPageViewAnalyticsController,
};