// scripts/seedAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User"); // adjust path

const createAdmin = async () => {
  await mongoose.connect("mongodb://localhost:27017/your-database-as");

  const email = "admin111@example.com";
  const password = "Admin@123";
  const hashedPassword = await bcrypt.hash(password, 10);

  const adminUser = new User({
    name: "Admin User",
    email,
    password: hashedPassword,
    isAdmin: true,
    isVerified: true, // skip OTP for admin
  });

  await adminUser.save();
  console.log("Admin user created:", adminUser);
  mongoose.connection.close();
};

createAdmin();
