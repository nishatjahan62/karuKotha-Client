
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import ProductManagement from "@/components/dashboard/ProductManagement";

export default function AdminProductsPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <ProductManagement role="ADMIN" />
    </ProtectedRoute>
  );
}
