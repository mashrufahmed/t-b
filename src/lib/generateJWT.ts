import jwt from 'jsonwebtoken';

interface Payload {
  id: string;
  email: string;
  role: string;
}

export const generateJwt = (payload: Payload) => {
  return jwt.sign(
    {
      id: payload.id,
      email: payload.email,
      role: payload.role,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: '10d',
    }
  );
};

export const verifyToken = (token: string) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET as string);
  } catch (error) {
    console.error('Token verification failed:', error);
    throw error;
  }
};
