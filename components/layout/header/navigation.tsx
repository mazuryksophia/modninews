import Link from "next/link"
import { siteConfig } from "@/data/site-data"

interface NavigationProps {
  variant?: "desktop" | "mobile"
  onItemClick?: () => void
}

export function Navigation({ variant = "desktop", onItemClick }: NavigationProps) {
  if (variant === "mobile") {
    return (
      <nav className="md:hidden py-4 border-t border-border animate-in slide-in-from-top">
        <div className="flex flex-col gap-4">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-sm tracking-wider uppercase hover:text-primary transition-colors"
              onClick={onItemClick}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    )
  }

  return (
    <nav className="hidden md:flex items-center gap-8">
      {siteConfig.navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="font-mono text-sm tracking-wider uppercase hover:text-primary transition-colors"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}

