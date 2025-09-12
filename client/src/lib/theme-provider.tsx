import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  seniorMode: boolean
  setSeniorMode: (enabled: boolean) => void
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
  seniorMode: false,
  setSeniorMode: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "vite-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme
  )
  const [seniorMode, setSeniorMode] = useState(() => 
    localStorage.getItem("senior-mode") === "true"
  )

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
    if (seniorMode) {
      root.classList.add("senior-mode")
    } else {
      root.classList.remove("senior-mode")
    }
  }, [theme, seniorMode])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setTheme(theme)
    },
    seniorMode,
    setSeniorMode: (enabled: boolean) => {
      localStorage.setItem("senior-mode", enabled.toString())
      setSeniorMode(enabled)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)
  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")
  return context
}