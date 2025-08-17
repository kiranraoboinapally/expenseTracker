// src/routes/authRoutes.ts

import express from 'express';
import { login } from '../controllers/authController';

const router = express.Router();

// Define the POST /login route
router.post('/login', login);

export default router;
