const bcrypt = require("bcryptjs");
const User = require("./user.model");

const createDefaultSuperAdmin = async () => {
  try {
    const superAdminEmail = process.env.SUPER_ADMIN_EMAIL;
    const superAdminPassword = process.env.SUPER_ADMIN_PASSWORD;

    if (!superAdminEmail || !superAdminPassword) {
      console.log("Super Admin email or password missing in .env");
      return;
    }

    const existingSuperAdmin = await User.findOne({
      email: superAdminEmail,
      role: "SUPER_ADMIN",
    });

    if (existingSuperAdmin) {
      console.log("Default Super Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash(superAdminPassword, 10);

    await User.create({
      name: "Super Admin",
      email: superAdminEmail,
      password: hashedPassword,
      role: "SUPER_ADMIN",
      isActive: true,
    });

    console.log("Default Super Admin created successfully");
  } catch (error) {
    console.log("Default Super Admin create failed:", error.message);
  }
};

module.exports = createDefaultSuperAdmin;