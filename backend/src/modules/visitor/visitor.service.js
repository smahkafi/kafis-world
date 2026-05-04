const Visitor = require("./visitor.model");

const DUPLICATE_BLOCK_MINUTES = 30;

const normalizePath = (path) => {
  if (!path || typeof path !== "string") {
    return "/";
  }

  const cleanPath = path.trim();

  return cleanPath || "/";
};

const normalizeIpAddress = (ipAddress) => {
  if (!ipAddress || typeof ipAddress !== "string") {
    return "unknown";
  }

  return ipAddress.replace("::ffff:", "").trim() || "unknown";
};

const trackPageView = async (payload = {}) => {
  const path = normalizePath(payload.path);
  const ipAddress = normalizeIpAddress(payload.ipAddress);

  const duplicateBlockTime = new Date(
    Date.now() - DUPLICATE_BLOCK_MINUTES * 60 * 1000
  );

  const existingRecentView = await Visitor.findOne({
    path,
    ipAddress,
    visitedAt: {
      $gte: duplicateBlockTime,
    },
  }).lean();

  if (existingRecentView) {
    return {
      counted: false,
      reason: "Duplicate page view ignored within 30 minutes.",
      data: existingRecentView,
    };
  }

  const pageView = await Visitor.create({
    path,
    ipAddress,
    visitedAt: new Date(),
  });

  return {
    counted: true,
    reason: "Page view tracked successfully.",
    data: pageView,
  };
};

const getLast7DaysData = async () => {
  const now = new Date();
  const days = [];

  for (let index = 6; index >= 0; index--) {
    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - index
    );

    const endOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - index + 1
    );

    const views = await Visitor.countDocuments({
      visitedAt: {
        $gte: startOfDay,
        $lt: endOfDay,
      },
    });

    days.push({
      label: startOfDay.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      date: startOfDay.toISOString().split("T")[0],
      views,
    });
  }

  return days;
};

const getPageViewAnalytics = async () => {
  const now = new Date();

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfYear = new Date(now.getFullYear(), 0, 1);

  const [today, monthly, yearly, uniqueTodayAgg, topPages, last7Days] =
    await Promise.all([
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

      Visitor.aggregate([
        {
          $match: {
            visitedAt: {
              $gte: startOfToday,
            },
          },
        },
        {
          $group: {
            _id: "$ipAddress",
          },
        },
        {
          $count: "count",
        },
      ]),

      Visitor.aggregate([
        {
          $group: {
            _id: "$path",
            views: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            views: -1,
          },
        },
        {
          $limit: 5,
        },
      ]),

      getLast7DaysData(),
    ]);

  return {
    today,
    monthly,
    yearly,
    uniqueToday: uniqueTodayAgg[0]?.count || 0,
    topPages,
    last7Days,
  };
};

module.exports = {
  trackPageView,
  getPageViewAnalytics,
};