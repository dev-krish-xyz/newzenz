import fs from "fs";
import path from "path";
import { Product } from "@/types/product";

const DATA_PATH = path.join(process.cwd(), "data", "products.json");

export function getProducts(): Product[] {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw) as Product[];
}

export function getProduct(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id);
}

export function saveProducts(products: Product[]): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(products, null, 2));
}

export function createProduct(data: Omit<Product, "id" | "createdAt">): Product {
  const products = getProducts();
  const id = String(Date.now());
  const product: Product = { ...data, id, createdAt: new Date().toISOString() };
  products.push(product);
  saveProducts(products);
  return product;
}

export function updateProduct(id: string, data: Partial<Product>): Product | null {
  const products = getProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...data };
  saveProducts(products);
  return products[idx];
}

export function deleteProduct(id: string): boolean {
  const products = getProducts();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) return false;
  saveProducts(filtered);
  return true;
}
