import Link from "next/link"
import { siteConfig } from "@/data/site-data"

export function FooterNavigation() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-4 font-mono">Навігація</h3>
      <ul className="space-y-2 font-mono text-sm">
        {siteConfig.footer.navigation.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

