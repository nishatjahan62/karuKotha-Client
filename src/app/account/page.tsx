import type { Metadata } from "next";
import { AccountPanel } from "@/components/auth/AccountPanel";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export const metadata: Metadata = {
  title: "Your Account | KaruKotha",
  description: "Review your KaruKotha profile details and manage your session.",
};

export default function AccountPage() {
  return (
    <ProtectedRoute>
      <AccountPanel />
    </ProtectedRoute>
  );
}
