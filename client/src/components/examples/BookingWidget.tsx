import { ThemeProvider } from "@/lib/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/toaster"
import BookingWidget from "../BookingWidget"

export default function BookingWidgetExample() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <BookingWidget />
          <Toaster />
        </div>
      </TooltipProvider>
    </ThemeProvider>
  )
}