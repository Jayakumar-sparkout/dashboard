"use client"

import { useTheme } from "next-themes"
import { Toggle } from "@/components/ui/toggle" 
import { Sun, Moon } from "lucide-react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === "dark"

  return (
    <Toggle
      pressed={isDark}
      aria-label="Toggle theme"
      onPressedChange={(pressed) => setTheme(pressed ? "dark" : "light")}
    >
      {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </Toggle>
  )
}
