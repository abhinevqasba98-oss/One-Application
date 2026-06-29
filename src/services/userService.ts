import type { User, UserStatus } from '@/types';
import { STATIC_USERS } from '@/constants/staticData';

let users = [...STATIC_USERS];

export function getAllUsers() {
  return [...users];
}

export function createUser(data: Omit<User, 'id'> & { status?: UserStatus }) {
  const newUser = { id: crypto.randomUUID(), status: 'ACTIVE' as UserStatus, ...data };
  users = [newUser, ...users];
  return newUser;
}

export function updateUser(id: string, data: Partial<User & { status: UserStatus }>) {
  const index = users.findIndex((user) => user.id === id);
  if (index === -1) {
    throw new Error('User not found');
  }
  users[index] = { ...users[index], ...data };
  return users[index];
}

export function removeUser(id: string) {
  users = users.filter((user) => user.id !== id);
}

export const userService = {
  getAll: getAllUsers,
  create: createUser,
  update: updateUser,
  remove: removeUser,
};
