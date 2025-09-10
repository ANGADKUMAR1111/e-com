require("dotenv").config({ path: __dirname + "/../.env" });
const mongoose = require("mongoose");

exports.connectToDB = async () => {
  try {
    console.log("Mongo URI:", process.env.MONGO_URI); // Debug
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to DB");
  } catch (error) {
    console.error("❌ DB connection error:", error.message);
    process.exit(1);
  }
};
