// scripts/seedAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User"); // adjust path

const createAdmin = async () => {
  await mongoose.connect("mongodb+srv://angadkumar1860053_db_user:ix0kWPPh5WXT8l2Y@cluster0.6q1s89e.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1");

  const email = "admin123@test.com";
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
