import { NextRequest, NextResponse } from "next/server";
import { getProducts, createProduct, saveProducts } from "@/lib/products";

export async function GET() {
  return NextResponse.json(getProducts());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, description, category, material, dimensions, printTime, price, images, featured, available } = body;

  if (!name || !category || !material || !dimensions || !printTime || price === undefined) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const product = createProduct({
    name,
    description: description ?? "",
    category,
    material,
    dimensions,
    printTime,
    price: Number(price),
    images: images ?? [],
    featured: Boolean(featured),
    available: available !== false,
  });

  return NextResponse.json(product, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const products = getProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return NextResponse.json({ error: "Not found" }, { status: 404 });

  products[idx] = { ...products[idx], ...data };
  saveProducts(products);
  return NextResponse.json(products[idx]);
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return NextResponse.json({ error: "Not found" }, { status: 404 });

  saveProducts(filtered);
  return NextResponse.json({ ok: true });
}
