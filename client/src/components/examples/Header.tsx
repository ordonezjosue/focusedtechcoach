import { ThemeProvider } from "@/lib/theme-provider"
import Header from "../Header"

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <div className="p-8">
          <h1 className="text-2xl font-bold">Header Component Demo</h1>
          <p className="text-muted-foreground mt-2">
            Try the mobile menu, theme toggle, and senior mode switch.
          </p>
        </div>
      </div>
    </ThemeProvider>
  )
}