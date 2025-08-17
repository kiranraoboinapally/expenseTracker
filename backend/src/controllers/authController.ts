// src/controllers/authController.ts

import jwt from 'jsonwebtoken';
import { User } from '../models/User';  // Assuming you're using TypeORM or any ORM

// Login controller
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ where: { email } });

    // If user doesn't exist or password doesn't match
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // User authenticated successfully, create JWT token
    const payload = { userId: user.id, username: user.username };  // You can add more user data if needed
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' }); // Token expires in 1 hour

    // Respond with the token
    return res.json({ message: 'Login successful', token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
