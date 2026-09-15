import { NextRequest, NextResponse } from "next/server";
import {
  getUsersController,
  createUserController,
} from "./application/controllers/user.controller";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = {
    page: parseInt(searchParams.get("page") || "1"),
    limit: parseInt(searchParams.get("limit") || "10"),
    role: (searchParams.get("role") as "installer" | "admin") || undefined,
    search: searchParams.get("search") || undefined,
  };

  const result = await getUsersController(query);
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await createUserController(body);
  return NextResponse.json(result.body, { status: result.status });
}
