import type { Metadata } from "next";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { RoleDashboard } from "@/components/auth/RoleDashboard";

export const metadata: Metadata = {
  title: "Seller Dashboard | KaruKotha",
  description: "Your KaruKotha seller dashboard.",
};

export default function SellerDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["SELLER"]}>
      <RoleDashboard role="SELLER" />
    </ProtectedRoute>
  );
}
