import { DashboardLayout } from "@/components/finance/dashboard-layout";
import { Outlet } from "react-router-dom";

export default function FinanceLayout() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}
