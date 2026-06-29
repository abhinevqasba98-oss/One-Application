export type Role = 'USER' | 'ADMIN' | 'SUPER_ADMIN';

export type UserStatus = 'ACTIVE' | 'DISABLED';

export interface ApiError {
  message: string;
  status?: number;
}
