"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-foreground">MEI Assistant</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === "/" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Início
          </Link>
          <Link
            href="/chat"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              pathname === "/chat" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Chat
          </Link>
          <Button asChild size="sm" className="ml-2">
            <Link href="/chat">Começar Agora</Link>
          </Button>
        </div>
      </div>
    </nav>
  )
}
