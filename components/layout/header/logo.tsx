import Link from "next/link"
import { siteConfig } from "@/data/site-data"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="w-10 h-10 bg-primary flex items-center justify-center">
        <span className="text-primary-foreground font-bold text-xl font-mono">{siteConfig.logo.text}</span>
      </div>
      <span className="font-bold text-xl hidden sm:inline">{siteConfig.logo.fullName}</span>
    </Link>
  )
}

