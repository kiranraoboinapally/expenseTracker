import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { generateToken } from "../utils/jwt";
import  AppDataSource  from "../config/database";

const router = Router();

router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await AppDataSource.getRepository(User).findOne({ where: { email } });
  if (existingUser) {
    return res.status(400).json({ message: "Email already in use" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User();
  user.username = username;
  user.email = email;
  user.password = hashedPassword;

  await AppDataSource.manager.save(user);

  return res.status(201).json({ message: "User created successfully" });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await AppDataSource.getRepository(User).findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = generateToken(user.id, user.username);
  return res.json({ message: "Login successful", token });
});

export default router;
