import type {
  AuthResponse,
  ForgotPasswordData,
  LoginCredentials,
  OtpVerificationData,
  ResetPasswordData,
  SignUpData,
} from '@/types';
import { DEMO_ACCOUNTS_BY_EMAIL, DEMO_OTP } from '@/constants/demoAccounts';

export function login(credentials: LoginCredentials): AuthResponse {
  const email = credentials.email.trim().toLowerCase();
  const account = DEMO_ACCOUNTS_BY_EMAIL[email];

  if (!account || credentials.password !== account.password) {
    throw new Error('Invalid email or password');
  }

  return {
    user: { ...account.user, lastLogin: new Date().toISOString() },
    accessToken: `static-token-${account.user.role.toLowerCase()}`,
    refreshToken: `static-refresh-${account.user.role.toLowerCase()}`,
  };
}

export function signup(data: SignUpData): { message: string } {
  return { message: `Verification email sent to ${data.email}` };
}

export function forgotPassword(data: ForgotPasswordData): { message: string } {
  return { message: `OTP sent to ${data.email}` };
}

export function verifyOtp(data: OtpVerificationData): { message: string } {
  if (data.otp !== DEMO_OTP) {
    throw new Error('Invalid OTP');
  }
  return { message: 'OTP verified successfully' };
}

export function resetPassword(data: ResetPasswordData): { message: string } {
  if (data.otp !== DEMO_OTP) {
    throw new Error('Invalid OTP');
  }
  return { message: 'Password reset successfully' };
}

export const authService = {
  login,
  signup,
  forgotPassword,
  verifyOtp,
  resetPassword,
};
