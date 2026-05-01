const mongoose = require("mongoose");
const app = require("./app");
const createDefaultSuperAdmin = require("./modules/user/user.seed");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "kafis-world-db",
    });

    console.log("MongoDB connected successfully");

    await createDefaultSuperAdmin();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Server start failed:", error.message);
    process.exit(1);
  }
};

startServer();