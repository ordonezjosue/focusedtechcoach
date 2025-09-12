import { ThemeProvider } from "@/lib/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/toaster"
import Header from "../Header"
import HomePage from "../HomePage"
import Footer from "../Footer"

export default function HomePageExample() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <main>
            <HomePage />
          </main>
          <Footer />
          <Toaster />
        </div>
      </TooltipProvider>
    </ThemeProvider>
  )
}