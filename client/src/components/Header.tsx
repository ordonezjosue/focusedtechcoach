import { useState } from "react"
import { Link, useLocation } from "wouter"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Menu, Moon, Sun, Accessibility } from "lucide-react"
import { useTheme } from "@/lib/theme-provider"

export default function Header() {
  const [, setLocation] = useLocation()
  const { theme, setTheme, seniorMode, setSeniorMode } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/", label: "Home", isRoute: true },
    { href: "#services", label: "Services", isRoute: false },
    { href: "#pricing", label: "Pricing", isRoute: false },
    { href: "#locations", label: "Locations", isRoute: false },
    { href: "#testimonials", label: "Reviews", isRoute: false },
    { href: "#faq", label: "FAQ", isRoute: false },
    { href: "#contact", label: "Contact", isRoute: false }
  ]

  const handleNavClick = (href: string, isRoute: boolean) => {
    if (isRoute) {
      setLocation(href)
    } else {
      // Scroll to section
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="font-bold text-xl text-primary">FocusedTech</div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            item.isRoute ? (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ) : (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href, item.isRoute)}
                className="text-sm font-medium transition-colors hover:text-primary"
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            )
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </Button>

          {/* Senior Mode Toggle */}
          <div className="hidden sm:flex items-center space-x-2">
            <Accessibility className="h-4 w-4" />
            <Switch
              checked={seniorMode}
              onCheckedChange={setSeniorMode}
              data-testid="switch-senior-mode"
            />
          </div>

          {/* CTA Button */}
          <Button
            onClick={() => handleNavClick("#contact", false)}
            className="hidden sm:inline-flex"
            data-testid="button-book-now-header"
          >
            Book Now
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Button
                    key={item.href}
                    variant="ghost"
                    className="justify-start"
                    onClick={() => handleNavClick(item.href, item.isRoute)}
                    data-testid={`button-mobile-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </Button>
                ))}
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm font-medium">Senior Mode</span>
                    <Switch
                      checked={seniorMode}
                      onCheckedChange={setSeniorMode}
                    />
                  </div>
                </div>
                <Button
                  onClick={() => handleNavClick("#contact", false)}
                  className="w-full"
                  data-testid="button-book-now-mobile"
                >
                  Book Now
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}