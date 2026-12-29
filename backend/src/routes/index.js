const express = require("express");
const router = express.Router();

const authRoutes = require("../modules/auth/auth.routes");
const userRoutes = require("../modules/user/user.routes");
const notificationRoutes = require("../modules/notification/notification.routes");
const settingsRoutes = require("../modules/settings/settings.routes");
const projectRoutes = require("../modules/project/project.routes");
const uploadRoutes = require("../modules/upload/upload.routes");
const leadRoutes = require("../modules/lead/lead.routes");
const visitorRoutes = require("../modules/visitor/visitor.routes");
const caseStudyRoutes = require("../modules/caseStudy/caseStudy.routes");
const blogRoutes = require("../modules/blog/blog.routes");
const cvRoutes = require("../modules/cv/cv.routes");
const experienceRoutes = require("../modules/experience/experience.routes");
const educationRoutes = require("../modules/education/education.routes");
const certificationRoutes = require("../modules/certification/certification.routes");

// ✅ NEW CONTACT ROUTE
const contactRoutes = require("../modules/contact/contact.routes");

// Routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/notifications", notificationRoutes);
router.use("/settings", settingsRoutes);
router.use("/projects", projectRoutes);
router.use("/case-studies", caseStudyRoutes);
router.use("/blogs", blogRoutes);
router.use("/cv", cvRoutes);
router.use("/experiences", experienceRoutes);
router.use("/upload", uploadRoutes);
router.use("/leads", leadRoutes);
router.use("/visitors", visitorRoutes);
router.use("/education", educationRoutes);
router.use("/certifications", certificationRoutes);

// ✅ ADD THIS
router.use("/contacts", contactRoutes);

module.exports = router;