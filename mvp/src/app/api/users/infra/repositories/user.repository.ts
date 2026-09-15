import { connectToDatabase } from "@/core/database";
import User, { IUser } from "@/domain/models/user";
import bcrypt from "bcryptjs";
import { CreateUserData, UpdateUserData, UserQueryParams, UserPaginationResult } from "../../domain/types/user.types";

export async function findAllUsers(params: UserQueryParams): Promise<UserPaginationResult> {
  await connectToDatabase();

  const page = params.page || 1;
  const limit = params.limit || 10;
  const skip = (page - 1) * limit;

  const query: Record<string, unknown> = {};
  if (params.role) query.role = params.role;
  if (params.search) {
    query.$or = [
      { name: { $regex: params.search, $options: "i" } },
      { email: { $regex: params.search, $options: "i" } },
    ];
  }

  const [users, total] = await Promise.all([
    User.find(query).select("-password").sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(query),
  ]);

  return {
    users: users as unknown as IUser[],
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  } as unknown as UserPaginationResult;
}

export async function findUserById(id: string): Promise<IUser | null> {
  await connectToDatabase();
  return User.findById(id).select("-password");
}

export async function findUserByEmail(email: string): Promise<IUser | null> {
  await connectToDatabase();
  return User.findOne({ email: email.toLowerCase() });
}

export async function createUser(data: CreateUserData): Promise<IUser> {
  await connectToDatabase();

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await User.create({
    name: data.name,
    email: data.email.toLowerCase(),
    password: hashedPassword,
    role: data.role || "installer",
    company: data.company || "",
    phone: data.phone || "",
    cnpj: data.cnpj || "",
    image: data.image || "",
  });

  return user;
}

export async function updateUser(id: string, data: UpdateUserData): Promise<IUser | null> {
  await connectToDatabase();

  const updateData: Record<string, string | undefined> = {};
  if (data.name) updateData.name = data.name;
  if (data.email) updateData.email = data.email.toLowerCase();
  if (data.role) updateData.role = data.role;
  if (data.company !== undefined) updateData.company = data.company;
  if (data.phone !== undefined) updateData.phone = data.phone;
  if (data.cnpj !== undefined) updateData.cnpj = data.cnpj;
  if (data.image !== undefined) updateData.image = data.image;

  if (data.password) {
    updateData.password = await bcrypt.hash(data.password, 12);
  }

  return User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).select("-password");
}

export async function deleteUser(id: string): Promise<boolean> {
  await connectToDatabase();
  const user = await User.findByIdAndDelete(id);
  return !!user;
}
