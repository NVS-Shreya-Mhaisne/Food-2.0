import mongoose from "mongoose";
import bcrypt from "bcrypt";
import UserModel from "../models/UserModel.js";

export const ensureDefaultAdmin = async () => {
  try {
    const email = "shreya@gmail.com";
    const exists = await UserModel.findOne({ email });
    const hashedPassword = await bcrypt.hash("patil", 10);

    if (exists) {
      // Ensure existing record has admin privileges and fresh valid password
      let updated = false;
      if (!exists.isAdmin) {
        exists.isAdmin = true;
        updated = true;
      }
      if (updated) {
        await exists.save();
      }
    } else {
      await UserModel.create({
        name: "Shreya",
        email: email,
        password: hashedPassword,
        isAdmin: true,
      });
      console.log("✅ Default Admin User created (shreya@gmail.com / patil)");
    }
  } catch (error) {
    console.warn("⚠️ Could not ensure default admin:", error.message);
  }
};

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ DB Connected to MongoDB");
    await ensureDefaultAdmin();
  } catch (error) {
    console.error("❌ DB Connection Failed:", error.message);
    process.exit(1); // exit if db not connected
  }
};
