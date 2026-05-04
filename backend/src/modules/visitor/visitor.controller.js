const {
  trackPageView,
  getPageViewAnalytics,
} = require("./visitor.service");

const getClientIpAddress = (req) => {
  const forwardedFor = req.headers["x-forwarded-for"];

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return (
    req.ip ||
    req.connection?.remoteAddress ||
    req.socket?.remoteAddress ||
    "unknown"
  );
};

const trackPageViewController = async (req, res) => {
  try {
    const pageView = await trackPageView({
      path: req.body.path,
      ipAddress: getClientIpAddress(req),
    });

    res.status(pageView.counted ? 201 : 200).json({
      success: true,
      message: pageView.reason,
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