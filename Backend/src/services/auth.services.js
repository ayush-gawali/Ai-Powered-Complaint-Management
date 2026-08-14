import User from "../models/User.js";
import {
  hashPassword,
  comparePassword,
} from "../utils/password.js";
import { generateAccessToken } from "../utils/token.js";

export const registerUser = async ({
  name,
  email,
  password,
  phone,
}) => {
  const existingUser = await User.findOne({
    email: email.toLowerCase(),
  });

  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  const hashedPassword = await hashPassword(password);

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    phone,
    role: "citizen",
  });

  const token = generateAccessToken(user);

  return {
    user,
    token,
  };
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({
    email: email.toLowerCase(),
  }).select("+password");

  if (!user) {
    throw new Error("Invalid email or password");
  }

  if (!user.isActive) {
    throw new Error("Your account has been disabled");
  }

  const isPasswordCorrect = await comparePassword(
    password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new Error("Invalid email or password");
  }

  user.lastLogin = new Date();

  await user.save();

  const token = generateAccessToken(user);

  user.password = undefined;

  return {
    user,
    token,
  };
};