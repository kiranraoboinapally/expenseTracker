import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Middleware to protect routes
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header("Authorization")?.split(" ")[1];

  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }

  // Verify the token and decode it
  jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }
    // Store the decoded user information in the request object
    req.user = decoded;
    next();
  });
};
