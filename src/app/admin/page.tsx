import { getProducts } from "@/lib/products";
import AdminDashboard from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const products = getProducts();
  return <AdminDashboard initialProducts={products} />;
}
