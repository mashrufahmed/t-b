import type { IUser } from '../../models/user.model.ts';

declare module '@auth/express' {
  interface Session {
    user: IUser;
  }

  interface User {
    id: string;
    email: string;
    name: string;
    image?: string;
    role?: string;
  }
}

declare module '@auth/express/jwt' {
  interface JWT {
    id: string;
    email: string;
    role: string;
  }
}
export {};
