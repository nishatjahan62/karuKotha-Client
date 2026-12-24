import type { Metadata } from "next";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { RoleDashboard } from "@/components/auth/RoleDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard | KaruKotha",
  description: "Your KaruKotha admin dashboard.",
};

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <RoleDashboard role="ADMIN" />
    </ProtectedRoute>
  );
}
