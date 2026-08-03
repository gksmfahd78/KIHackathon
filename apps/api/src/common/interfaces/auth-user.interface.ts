import { UserRole, UserType } from '@prisma/client';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  userType: UserType;
}
