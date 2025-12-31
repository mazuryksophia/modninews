"use client"

import type React from "react"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  onSearch: (e: React.FormEvent) => void
}

export function SearchBar({ searchQuery, onSearchChange, onSearch }: SearchBarProps) {
  return (
    <div className="py-4 border-t border-border animate-in slide-in-from-top">
      <form onSubmit={onSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="Пошук статей..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-1 px-4 py-2 border border-input bg-background font-mono text-sm"
          autoFocus
        />
        <Button type="submit" className="font-mono">
          Знайти
        </Button>
      </form>
    </div>
  )
}

