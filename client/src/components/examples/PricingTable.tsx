import { ThemeProvider } from "@/lib/theme-provider"
import PricingTable from "../PricingTable"

export default function PricingTableExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <PricingTable />
      </div>
    </ThemeProvider>
  )
}