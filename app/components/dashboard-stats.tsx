"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Package, AlertTriangle, TrendingUp, TrendingDown, Activity } from "lucide-react"
import { formatCurrency, formatNumber } from "@/lib/currency"
import { settingsManager } from "@/lib/settings"
import type { DashboardStatsType } from "@/lib/types"

export default function DashboardStats() {
  const [stats, setStats] = useState<DashboardStatsType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/dashboard/stats")
      if (!response.ok) {
        throw new Error("Failed to fetch stats")
      }
      const data = await response.json()
      setStats(data)
      setError(null)
    } catch (err) {
      console.error("Error fetching dashboard stats:", err)
      setError("Failed to load dashboard stats")
      // Fallback to mock data
      setStats({
        totalProducts: 156,
        lowStockItems: 8,
        totalValue: 2234567.5,
        monthlyRevenue: 567890.25,
        monthlyExpenses: 345678.75,
        netProfit: 222211.5,
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="space-y-0 pb-2">
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-full"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error || !stats) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-full">
          <CardContent className="p-6 text-center">
            <p className="text-red-600">{error || "No data available"}</p>
            <button onClick={fetchStats} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
              Retry
            </button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currency = settingsManager.getCurrency()

  const cards = [
    {
      title: "Total Products",
      value: formatNumber(stats.totalProducts),
      description: "Active inventory items",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      change: "+12%",
      changeType: "positive" as const,
    },
    {
      title: "Low Stock Alerts",
      value: stats.lowStockItems.toString(),
      description: "Items need restocking",
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50",
      change: stats.lowStockItems > 0 ? "Action needed" : "All good",
      changeType: stats.lowStockItems > 0 ? ("negative" as const) : ("positive" as const),
    },
    {
      title: "Inventory Value",
      value: formatCurrency(stats.totalValue, currency),
      description: "Total stock value",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
      change: "+8.2%",
      changeType: "positive" as const,
    },
    {
      title: "Monthly Revenue",
      value: formatCurrency(stats.monthlyRevenue, currency),
      description: "This month's income",
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      change: "+15.3%",
      changeType: "positive" as const,
    },
    {
      title: "Monthly Expenses",
      value: formatCurrency(stats.monthlyExpenses, currency),
      description: "This month's costs",
      icon: TrendingDown,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      change: "-5.1%",
      changeType: "positive" as const,
    },
    {
      title: "Net Profit",
      value: formatCurrency(stats.netProfit, currency),
      description: "Monthly profit/loss",
      icon: Activity,
      color: stats.netProfit >= 0 ? "text-green-600" : "text-red-600",
      bgColor: stats.netProfit >= 0 ? "bg-green-50" : "bg-red-50",
      change: stats.netProfit >= 0 ? "Profitable" : "Loss",
      changeType: stats.netProfit >= 0 ? ("positive" as const) : ("negative" as const),
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => (
        <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">{card.title}</CardTitle>
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${card.color} mb-1`}>{card.value}</div>
            <p className="text-xs text-gray-500 mb-2">{card.description}</p>
            <div className="flex items-center">
              <span
                className={`text-xs font-medium ${card.changeType === "positive" ? "text-green-600" : "text-red-600"}`}
              >
                {card.change}
              </span>
              <span className="text-xs text-gray-400 ml-1">vs last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
