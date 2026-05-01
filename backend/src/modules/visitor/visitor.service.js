const Visitor = require("./visitor.model");

const trackPageView = async (payload = {}) => {
  const pageView = await Visitor.create({
    path: payload.path || "/",
    visitedAt: new Date(),
  });

  return pageView;
};

const getPageViewAnalytics = async () => {
  const now = new Date();

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const startOfYear = new Date(now.getFullYear(), 0, 1);

  const [today, monthly, yearly] = await Promise.all([
    Visitor.countDocuments({
      visitedAt: {
        $gte: startOfToday,
      },
    }),

    Visitor.countDocuments({
      visitedAt: {
        $gte: startOfMonth,
      },
    }),

    Visitor.countDocuments({
      visitedAt: {
        $gte: startOfYear,
      },
    }),
  ]);

  return {
    today,
    monthly,
    yearly,
  };
};

module.exports = {
  trackPageView,
  getPageViewAnalytics,
};