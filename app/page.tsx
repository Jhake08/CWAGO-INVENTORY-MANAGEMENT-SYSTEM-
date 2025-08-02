import { Suspense } from "react"
import DashboardStats from "./components/dashboard-stats"
import RecentTransactions from "./components/recent-transactions"
import LowStockAlerts from "./components/low-stock-alerts"
import QuickActions from "./components/quick-actions"
import { CashflowChart, InventoryChart, SalesChart } from "./components/charts"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your inventory management system</p>
      </div>

      {/* Quick Actions */}
      <Suspense fallback={<div className="h-32 bg-gray-100 rounded-lg animate-pulse"></div>}>
        <QuickActions />
      </Suspense>

      {/* Dashboard Stats */}
      <Suspense fallback={<div className="h-32 bg-gray-100 rounded-lg animate-pulse"></div>}>
        <DashboardStats />
      </Suspense>

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Suspense fallback={<div className="h-80 bg-gray-100 rounded-lg animate-pulse"></div>}>
          <CashflowChart />
        </Suspense>
        <Suspense fallback={<div className="h-80 bg-gray-100 rounded-lg animate-pulse"></div>}>
          <SalesChart />
        </Suspense>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Suspense fallback={<div className="h-80 bg-gray-100 rounded-lg animate-pulse"></div>}>
            <InventoryChart />
          </Suspense>
        </div>
        <div className="space-y-6">
          <Suspense fallback={<div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>}>
            <LowStockAlerts />
          </Suspense>
        </div>
      </div>

      {/* Recent Transactions */}
      <Suspense fallback={<div className="h-64 bg-gray-100 rounded-lg animate-pulse"></div>}>
        <RecentTransactions />
      </Suspense>
    </div>
  )
}
