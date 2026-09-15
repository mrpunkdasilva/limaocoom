import { NextRequest, NextResponse } from "next/server";
import {
  getAllCategoriesController,
  createCategoryController,
} from "./application/controllers/category.controller";

export async function GET() {
  const result = await getAllCategoriesController();
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await createCategoryController(body);
  return NextResponse.json(result.body, { status: result.status });
}
