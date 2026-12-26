import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import UserModel from "./models/UserModel.js";
import { connectDB } from "./config/db.js";

const createAdmin = async () => {
  try {
    await connectDB();

    const email = "shreya@gmail.com";
    const hashedPassword = await bcrypt.hash("patil", 10);
    const exists = await UserModel.findOne({ email });

    if (exists) {
      exists.password = hashedPassword;
      exists.isAdmin = true;
      await exists.save();
      console.log("✅ Admin user already exists - reset password to 'patil' and set isAdmin=true!");
      process.exit(0);
    }

    const admin = await UserModel.create({
      name: "Shreya",
      email,
      password: hashedPassword,
      isAdmin: true,
    });

    console.log("✅ Admin user created successfully:", admin);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();
