import { ThemeProvider } from "@/lib/theme-provider"
import Footer from "../Footer"

export default function FooterExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <div className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-center mb-4">Page Content</h1>
          <p className="text-center text-muted-foreground">
            Scroll down to see the footer component
          </p>
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  )
}