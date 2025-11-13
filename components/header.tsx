"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const darkMode = localStorage.getItem("darkMode") === "true"
    setIsDark(darkMode)
    if (darkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !isDark
    setIsDark(newDarkMode)
    localStorage.setItem("darkMode", String(newDarkMode))
    if (newDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/app" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="relative h-10 w-10">
            <Image src="/images/role-seguro-logo.png" alt="BB Rolê Seguro" fill className="object-contain" />
          </div>
          <span className="text-xl font-bold">BB Rolê Seguro</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/app" className="text-sm font-medium transition-colors hover:text-primary">
            Eventos
          </Link>
          <Link href="/role-seguro" className="text-sm font-medium transition-colors hover:text-primary">
            Sobre o Seguro
          </Link>
          <Link href="/role-seguro/assistente" className="text-sm font-medium transition-colors hover:text-primary">
            Assistente IA
          </Link>
          <Link href="/role-seguro/faq" className="text-sm font-medium transition-colors hover:text-primary">
            FAQ
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="ml-2">
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </nav>

        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            <Link
              href="/app"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Eventos
            </Link>
            <Link
              href="/role-seguro"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre o Seguro
            </Link>
            <Link
              href="/role-seguro/assistente"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Assistente IA
            </Link>
            <Link
              href="/role-seguro/faq"
              className="text-sm font-medium transition-colors hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              FAQ
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDarkMode}
              className="w-full justify-start bg-transparent"
            >
              {isDark ? (
                <>
                  <Sun className="mr-2 h-4 w-4" /> Modo Claro
                </>
              ) : (
                <>
                  <Moon className="mr-2 h-4 w-4" /> Modo Escuro
                </>
              )}
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
