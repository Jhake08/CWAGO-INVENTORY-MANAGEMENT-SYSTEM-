"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, ArrowRightLeft, FileText, Download, RefreshCw } from "lucide-react"

export default function QuickActions() {
  const router = useRouter()

  const handleAction = (action: string) => {
    switch (action) {
      case "Add Product":
        router.push("/products")
        break
      case "New Transaction":
        router.push("/transactions")
        break
      case "View Reports":
        router.push("/reports")
        break
      case "Export Data":
        // Trigger export functionality
        handleExportData()
        break
      case "Refresh":
        // Refresh the page
        window.location.reload()
        break
      default:
        console.log(`${action} clicked`)
    }
  }

  const handleExportData = async () => {
    try {
      // Create a simple CSV export
      const [products, transactions] = await Promise.all([
        fetch("/api/products")
          .then((res) => res.json())
          .catch(() => []),
        fetch("/api/transactions")
          .then((res) => res.json())
          .catch(() => []),
      ])

      // Create CSV content
      let csvContent = "data:text/csv;charset=utf-8,"
      csvContent += "Type,Name,SKU,Category,Stock,Value,Date\n"

      products.forEach((product: any) => {
        csvContent += `Product,"${product.name}","${product.sku}","${product.category}",${product.currentStock},${product.sellingPrice},"${product.lastUpdated}"\n`
      })

      transactions.forEach((transaction: any) => {
        csvContent += `Transaction,"${transaction.productName}","","${transaction.type}",${transaction.quantity},${transaction.totalAmount},"${transaction.date}"\n`
      })

      // Download the file
      const encodedUri = encodeURI(csvContent)
      const link = document.createElement("a")
      link.setAttribute("href", encodedUri)
      link.setAttribute("download", `inventory_export_${new Date().toISOString().split("T")[0]}.csv`)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("Export failed:", error)
      alert("Export failed. Please try again.")
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <Button
            variant="outline"
            className="w-full h-16 flex flex-col items-center justify-center bg-transparent hover:bg-blue-50"
            onClick={() => handleAction("Add Product")}
          >
            <Plus className="h-5 w-5 mb-1" />
            <span className="text-xs">Add Product</span>
          </Button>

          <Button
            variant="outline"
            className="w-full h-16 flex flex-col items-center justify-center bg-transparent hover:bg-green-50"
            onClick={() => handleAction("New Transaction")}
          >
            <ArrowRightLeft className="h-5 w-5 mb-1" />
            <span className="text-xs">New Transaction</span>
          </Button>

          <Button
            variant="outline"
            className="w-full h-16 flex flex-col items-center justify-center bg-transparent hover:bg-purple-50"
            onClick={() => handleAction("View Reports")}
          >
            <FileText className="h-5 w-5 mb-1" />
            <span className="text-xs">View Reports</span>
          </Button>

          <Button
            variant="outline"
            className="w-full h-16 flex flex-col items-center justify-center bg-transparent hover:bg-orange-50"
            onClick={() => handleAction("Export Data")}
          >
            <Download className="h-5 w-5 mb-1" />
            <span className="text-xs">Export Data</span>
          </Button>

          <Button
            variant="outline"
            className="w-full h-16 flex flex-col items-center justify-center bg-transparent hover:bg-gray-50"
            onClick={() => handleAction("Refresh")}
          >
            <RefreshCw className="h-5 w-5 mb-1" />
            <span className="text-xs">Refresh</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
