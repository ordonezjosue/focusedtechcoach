import { ThemeProvider } from "@/lib/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/toaster"
import ContactForm from "../ContactForm"

export default function ContactFormExample() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <ContactForm />
          <Toaster />
        </div>
      </TooltipProvider>
    </ThemeProvider>
  )
}