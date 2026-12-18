
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

const resetPassword = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/IMOVIES");

    const user = await User.findOne({
      email: "udaytest@gmail.com"
    });

    if (!user) {
      console.log("Admin account not found");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_RESET_PASSWORD,
      10
    );

    user.password = hashedPassword;
    user.role = "admin";

    await user.save();

    console.log("Admin password reset successfully!");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

resetPassword();
