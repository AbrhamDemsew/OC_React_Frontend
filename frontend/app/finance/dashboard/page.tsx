import { DashboardLayout } from "@/components/finance/dashboard-layout"
import { DashboardOverview } from "@/components/finance/dashboard-overview"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardOverview />
    </DashboardLayout>
  )
}
