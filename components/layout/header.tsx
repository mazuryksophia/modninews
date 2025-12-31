"use client"

import type React from "react"
import { useState } from "react"
import { Logo } from "@/components/layout/header/logo"
import { Navigation } from "@/components/layout/header/navigation"
import { SearchBar } from "@/components/layout/header/search-bar"
import { HeaderActions } from "@/components/layout/header/header-actions"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Search query:", searchQuery)

    if (searchQuery.trim()) {
      window.location.href = `/news?search=${encodeURIComponent(searchQuery)}`
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Logo />

          <Navigation variant="desktop" />

          <HeaderActions
            searchOpen={searchOpen}
            mobileMenuOpen={mobileMenuOpen}
            onSearchToggle={() => setSearchOpen(!searchOpen)}
            onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </div>

        {searchOpen && (
          <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} onSearch={handleSearch} />
        )}

        {mobileMenuOpen && <Navigation variant="mobile" onItemClick={() => setMobileMenuOpen(false)} />}
      </div>
    </header>
  )
}

