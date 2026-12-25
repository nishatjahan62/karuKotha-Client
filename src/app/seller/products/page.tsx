
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import ProductManagement from "@/components/dashboard/ProductManagement";

export default function SellerProductsPage() {
  return (
    <ProtectedRoute allowedRoles={["SELLER"]}>
      <ProductManagement role="SELLER" />
    </ProtectedRoute>
  );
}
