import type { User } from '@/types';

type DemoUser = Omit<User, 'lastLogin'>;

export type DemoLoginAccount = {
  label: string;
  role: string;
  email: string;
  password: string;
  user: DemoUser;
};

/** Person-first label for the login demo picker */
export const getDemoAccountDisplay = (account: DemoLoginAccount) => {
  const name = `${account.user.firstName} ${account.user.lastName}`;
  const roleLabel =
    account.user.role === 'SUPER_ADMIN'
      ? 'Super Admin'
      : account.user.role === 'ADMIN'
        ? 'Admin'
        : 'User';

  const subtitle =
    account.user.role === 'USER' && account.user.department
      ? `${roleLabel} · ${account.user.department}`
      : roleLabel;

  return { name, subtitle };
};

export const DEMO_LOGIN_ACCOUNTS: DemoLoginAccount[] = [
  {
    label: 'Super Admin',
    role: 'Full system access',
    email: 'superadmin@oneapp.com',
    password: 'Super@123',
    user: {
      id: '1',
      firstName: 'Abhinev',
      lastName: 'Qasba',
      email: 'superadmin@oneapp.com',
      mobile: '+91 9876543210',
      role: 'SUPER_ADMIN',
      department: 'Engineering',
      designation: 'Lead Developer',
    },
  },
  {
    label: 'Admin',
    role: 'Manage users & roles',
    email: 'admin@oneapp.com',
    password: 'Admin@123',
    user: {
      id: '3',
      firstName: 'Sarah',
      lastName: 'Mitchell',
      email: 'admin@oneapp.com',
      mobile: '+91 9988776655',
      role: 'ADMIN',
      department: 'Operations',
      designation: 'Ops Manager',
    },
  },
  {
    label: 'User',
    role: 'Standard employee',
    email: 'user@oneapp.com',
    password: 'User@123',
    user: {
      id: '2',
      firstName: 'John',
      lastName: 'Doe',
      email: 'user@oneapp.com',
      mobile: '+91 9123456780',
      role: 'USER',
      department: 'Sales',
      designation: 'Account Executive',
    },
  },
  {
    label: 'Raj',
    role: 'Finance analyst',
    email: 'raj@oneapp.com',
    password: 'Raj@123',
    user: {
      id: '4',
      firstName: 'Raj',
      lastName: 'Patel',
      email: 'raj@oneapp.com',
      mobile: '+91 8877665544',
      role: 'USER',
      department: 'Finance',
      designation: 'Analyst',
    },
  },
];

export const DEMO_OTP = '123456';

export const DEMO_ACCOUNTS_BY_EMAIL = Object.fromEntries(
  DEMO_LOGIN_ACCOUNTS.map((account) => [
    account.email.toLowerCase(),
    { password: account.password, user: account.user },
  ]),
);
