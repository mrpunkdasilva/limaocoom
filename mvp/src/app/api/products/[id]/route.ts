import { NextRequest, NextResponse } from "next/server";
import {
  getProductController,
  updateProductController,
  deleteProductController,
} from "../application/controllers/product.controller";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const result = await getProductController({ id });
  return NextResponse.json(result.body, { status: result.status });
}

export async function PUT(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const body = await req.json();
  const result = await updateProductController(id, body);
  return NextResponse.json(result.body, { status: result.status });
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const { id } = await params;
  const result = await deleteProductController(id);
  return NextResponse.json(result.body, { status: result.status });
}
