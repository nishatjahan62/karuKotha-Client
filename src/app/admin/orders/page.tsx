
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import OrderManagement from "@/components/dashboard/OrderManagement";

export default function AdminOrdersPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <OrderManagement role="ADMIN" />
    </ProtectedRoute>
  );
}
