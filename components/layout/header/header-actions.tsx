"use client"

import { Menu, X, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeaderActionsProps {
  searchOpen: boolean
  mobileMenuOpen: boolean
  onSearchToggle: () => void
  onMobileMenuToggle: () => void
}

export function HeaderActions({ searchOpen, mobileMenuOpen, onSearchToggle, onMobileMenuToggle }: HeaderActionsProps) {
  return (
    <div className="flex items-center gap-4">
      <Button variant="ghost" size="icon" onClick={onSearchToggle} aria-label="Пошук">
        <Search className="w-5 h-5" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMobileMenuToggle}
        aria-label="Меню"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>
    </div>
  )
}

