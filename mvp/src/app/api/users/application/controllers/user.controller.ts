import { auth } from "@/core/auth";
import * as userService from "../use-cases/user.service";
import { CreateUserStrategy, UpdateUserStrategy, UpdateProfileStrategy } from "../../domain/strategies/user-strategies";
import { validateWithStrategy } from "../../domain/strategies/validation.strategy";
import { UserQueryRequestDto } from "../../domain/dto/user-request.dto";

interface ControllerResponse {
  status: number;
  body: Record<string, unknown>;
}

export async function getUsersController(query: UserQueryRequestDto): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  try {
    const result = await userService.getUsers({
      page: query.page || 1,
      limit: query.limit || 10,
      role: query.role,
      search: query.search,
    });
    return { status: 200, body: result as unknown as Record<string, unknown> };
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function getUserByIdController(id: string): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  if (!id) {
    return { status: 400, body: { error: "ID do usuário é obrigatório" } };
  }

  try {
    const user = await userService.getUserById(id);
    if (!user) {
      return { status: 404, body: { error: "Usuário não encontrado" } };
    }
    return { status: 200, body: { data: user } };
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function createUserController(body: unknown): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  const validation = validateWithStrategy(new CreateUserStrategy(), body);
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    const existingUser = await userService.getUserByEmail(validation.data!.email);
    if (existingUser) {
      return { status: 409, body: { error: "Já existe uma conta com este email" } };
    }

    const user = await userService.createUser(validation.data!);
    return { status: 201, body: { message: "Usuário criado com sucesso", data: user } };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error as { code: number }).code === 11000) {
      return { status: 409, body: { error: "Já existe uma conta com este email" } };
    }
    console.error("Erro ao criar usuário:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function updateUserController(id: string, body: unknown): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  if (!id) {
    return { status: 400, body: { error: "ID do usuário é obrigatório" } };
  }

  const validation = validateWithStrategy(new UpdateUserStrategy(), { id, ...body as object });
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    const user = await userService.updateUser(id, validation.data!);
    if (!user) {
      return { status: 404, body: { error: "Usuário não encontrado" } };
    }
    return { status: 200, body: { message: "Usuário atualizado com sucesso", data: user } };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error as { code: number }).code === 11000) {
      return { status: 409, body: { error: "Já existe uma conta com este email" } };
    }
    console.error("Erro ao atualizar usuário:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function deleteUserController(id: string): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  if (!id) {
    return { status: 400, body: { error: "ID do usuário é obrigatório" } };
  }

  try {
    const deleted = await userService.deleteUser(id);
    if (!deleted) {
      return { status: 404, body: { error: "Usuário não encontrado" } };
    }
    return { status: 200, body: { message: "Usuário removido com sucesso" } };
  } catch (error) {
    console.error("Erro ao remover usuário:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function getProfileController(): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user?.id) {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  try {
    const user = await userService.getUserById(session.user.id);
    if (!user) {
      return { status: 404, body: { error: "Usuário não encontrado" } };
    }
    return { status: 200, body: { data: user } };
  } catch (error) {
    console.error("Erro ao buscar perfil:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}

export async function updateProfileController(body: unknown): Promise<ControllerResponse> {
  const session = await auth();
  if (!session?.user?.id) {
    return { status: 401, body: { error: "Não autorizado" } };
  }

  const validation = validateWithStrategy(new UpdateProfileStrategy(), body);
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    const user = await userService.updateUser(session.user.id, validation.data!);
    if (!user) {
      return { status: 404, body: { error: "Usuário não encontrado" } };
    }
    return { status: 200, body: { message: "Perfil atualizado com sucesso", data: user } };
  } catch (error: unknown) {
    if (error && typeof error === "object" && "code" in error && (error as { code: number }).code === 11000) {
      return { status: 409, body: { error: "Já existe uma conta com este email" } };
    }
    console.error("Erro ao atualizar perfil:", error);
    return { status: 500, body: { error: "Erro interno do servidor" } };
  }
}
