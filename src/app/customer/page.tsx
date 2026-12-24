import type { Metadata } from "next";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { RoleDashboard } from "@/components/auth/RoleDashboard";

export const metadata: Metadata = {
  title: "Customer Dashboard | KaruKotha",
  description: "Your KaruKotha customer dashboard.",
};

export default function CustomerDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["CUSTOMER"]}>
      <RoleDashboard role="CUSTOMER" />
    </ProtectedRoute>
  );
}
