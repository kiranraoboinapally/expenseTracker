import jwt from 'jsonwebtoken';

export const generateToken = (userId: number, username: string) => {
  return jwt.sign({ userId, username }, process.env.JWT_SECRET!, { expiresIn: '1h' });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, process.env.JWT_SECRET!);
};
