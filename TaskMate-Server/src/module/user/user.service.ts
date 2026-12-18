import UserModel from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signupService = async (data: any) => {
  if (!data.fullname || !data.email || !data.password) {
    return { status: 400, body: { success: false, message: "Please provide all required fields." } };
  }

  const hashPassword = bcrypt.hashSync(data.password, 12);
  const user = await UserModel.create({ fullname: data.fullname, email: data.email, password: hashPassword });

  const safeUser = {
    _id: user._id,
    fullname: user.fullname,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };

  return { status: 201, body: { success: true, message: "User registered successfully", user: safeUser } };
};

export const loginService = async (data: any) => {
  if (!data.email || !data.password) {
    return { status: 400, body: { success: false, message: "Please provide all required fields." } };
  }

  const isUserexists = await UserModel.findOne({ email: data.email }).select("+password");
  if (!isUserexists) {
    return { status: 404, body: { success: false, message: "User not found." } };
  }

  const isPasswordValid = await bcrypt.compare(data.password, isUserexists.password);
  if (!isPasswordValid) {
    return { status: 401, body: { success: false, message: "Invalid email or password." } };
  }

  const token = jwt.sign({ userId: isUserexists._id.toString(), email: data.email }, process.env.JWT_SECRET!, { expiresIn: "7d" });
  const safeUser = {
    _id: isUserexists._id,
    fullname: isUserexists.fullname,
    email: isUserexists.email,
    createdAt: isUserexists.createdAt,
    updatedAt: isUserexists.updatedAt
  };

  return { status: 200, body: { success: true, message: "User login successfully", user: safeUser }, token: token };
};

export const logoutService = async () => {
  return { status: 200, body: { success: true, message: "User logout successfully", user: null } };
};

export const meService = async (userId: string) => {
  const user = await UserModel.findById(userId);
  return { status: 200, body: { success: true, message: "User profile fetched successfully", user: user } };
};
