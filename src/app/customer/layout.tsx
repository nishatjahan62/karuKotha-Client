
import DashboardShell from "@/components/dashboard/DashboardShell";

export default function CustomerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DashboardShell role="CUSTOMER">{children}</DashboardShell>;
}
