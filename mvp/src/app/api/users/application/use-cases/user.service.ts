import { UserDomain, CreateUserData, UpdateUserData, UserQueryParams, UserPaginationResult } from "../../domain/types/user.types";
import * as userRepository from "../../infra/repositories/user.repository";
import { toUserDomain, toUserDataArray } from "../../infra/mappers/user.mapper";

export async function getUsers(params: UserQueryParams): Promise<UserPaginationResult> {
  const result = await userRepository.findAllUsers(params);
  return {
    users: toUserDataArray(result.users as unknown as import("@/domain/models/user").IUser[]),
    pagination: result.pagination,
  };
}

export async function getUserById(id: string): Promise<UserDomain | null> {
  const user = await userRepository.findUserById(id);
  return user ? toUserDomain(user) : null;
}

export async function getUserByEmail(email: string): Promise<UserDomain | null> {
  const user = await userRepository.findUserByEmail(email);
  return user ? toUserDomain(user) : null;
}

export async function createUser(data: CreateUserData): Promise<UserDomain> {
  const user = await userRepository.createUser(data);
  return toUserDomain(user);
}

export async function updateUser(id: string, data: UpdateUserData): Promise<UserDomain | null> {
  const user = await userRepository.updateUser(id, data);
  return user ? toUserDomain(user) : null;
}

export async function deleteUser(id: string): Promise<boolean> {
  return userRepository.deleteUser(id);
}
