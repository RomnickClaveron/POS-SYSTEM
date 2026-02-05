import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import generateToken from "../utlis/generateToken.js";

export const registerUser = async (req, res) => {
  const { username, password, role } = req.body;

  const userExists = await User.findOne({ username });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    password: hashedPassword,
    role
  });

  res.json({
    _id: user._id,
    username: user.username,
    role: user.role,
    token: generateToken(user._id)
  });
};
