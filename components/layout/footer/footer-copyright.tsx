import Link from "next/link"
import { siteConfig } from "@/data/site-data"

export function FooterCopyright() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="font-mono text-sm">
        © {currentYear} {siteConfig.name}. Всі права захищені.
      </p>
      <Link href={siteConfig.footer.authorLink} className="font-mono text-sm hover:underline">
        © Мазурик Софія
      </Link>
    </div>
  )
}

