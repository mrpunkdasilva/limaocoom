import { NextRequest, NextResponse } from "next/server";
import {
  getProfileController,
  updateProfileController,
} from "../application/controllers/user.controller";

export async function GET() {
  const result = await getProfileController();
  return NextResponse.json(result.body, { status: result.status });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const result = await updateProfileController(body);
  return NextResponse.json(result.body, { status: result.status });
}
