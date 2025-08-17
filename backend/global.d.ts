// src/global.d.ts
import { User } from './src/models/User'; // Adjust the path to your User model

declare global {
  namespace Express {
    interface Request {
      user?: User; // or replace `User` with the appropriate type
    }
  }
}


