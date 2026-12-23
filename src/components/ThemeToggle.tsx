"use client"

import * as React from 'react'
import { useTheme } from 'next-themes'
import { Sun, Moon } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-12 h-6 sm:w-16 sm:h-8" />
  }

  const isDark = resolvedTheme === 'dark'

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark')
  }

  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex h-6 w-12 sm:h-8 sm:w-16 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none ${
        isDark ? 'bg-tech-red shadow-[0_0_12px_rgba(203,51,59,0.5)]' : 'bg-[var(--accent-color)] shadow-[0_0_12px_rgba(0,48,135,0.5)]'
      }`}
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={`pointer-events-none flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-white shadow-md transform ring-0 transition duration-300 ease-in-out ${
          isDark ? 'translate-x-6 sm:translate-x-8 text-tech-red' : 'translate-x-0 text-[var(--accent-color)]'
        }`}
      >
        {isDark ? <Moon className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
      </span>
    </button>
  )
}
