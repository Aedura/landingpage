"use client"

import { useState } from "react"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-primary">team aedura</div>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#product" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Product
            </Link>
            <Link href="#features" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#capabilities" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Capabilities
            </Link>
            <Link href="#contribute" className="text-sm text-foreground/70 hover:text-foreground transition-colors">
              Contribute
            </Link>
          </nav>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link href="#product" className="text-sm text-foreground/70 hover:text-foreground transition-colors py-2">
              Product
            </Link>
            <Link href="#features" className="text-sm text-foreground/70 hover:text-foreground transition-colors py-2">
              Features
            </Link>
            <Link
              href="#capabilities"
              className="text-sm text-foreground/70 hover:text-foreground transition-colors py-2"
            >
              Capabilities
            </Link>
            <Link href="#contribute" className="text-sm text-foreground/70 hover:text-foreground transition-colors py-2">
              Contribute
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
