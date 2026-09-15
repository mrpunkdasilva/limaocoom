import { NextRequest, NextResponse } from "next/server";
import {
  getUserByIdController,
  updateUserController,
  deleteUserController,
} from "../application/controllers/user.controller";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const result = await getUserByIdController(id);
  return NextResponse.json(result.body, { status: result.status });
}

export async function PUT(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const body = await req.json();
  const result = await updateUserController(id, body);
  return NextResponse.json(result.body, { status: result.status });
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const result = await deleteUserController(id);
  return NextResponse.json(result.body, { status: result.status });
}
