import { NextRequest, NextResponse } from "next/server";
import {
  getProductController,
  createProductController,
  updateProductController,
  deleteProductController,
} from "./application/controllers/product.controller";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = {
    id: searchParams.get("id") || undefined,
    sku: searchParams.get("sku") || undefined,
    q: searchParams.get("q") || undefined,
    category: searchParams.get("category") || undefined,
  };

  const result = await getProductController(query);
  return NextResponse.json(result.body, { status: result.status });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await createProductController(body);
  return NextResponse.json(result.body, { status: result.status });
}

export async function PUT(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") || "";
  const body = await req.json();
  const result = await updateProductController(id, body);
  return NextResponse.json(result.body, { status: result.status });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") || "";
  const result = await deleteProductController(id);
  return NextResponse.json(result.body, { status: result.status });
}
