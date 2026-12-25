
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function SellerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DashboardShell role="SELLER">{children}</DashboardShell>;
}
