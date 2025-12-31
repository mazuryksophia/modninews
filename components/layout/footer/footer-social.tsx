import { Facebook, Instagram } from "lucide-react"
import { siteConfig } from "@/data/site-data"

export function FooterSocial() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-4 font-mono">Соціальні мережі</h3>
      <div className="flex gap-4">
        <a
          href={siteConfig.footer.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="hover:opacity-80 transition-opacity"
        >
          <Facebook className="w-6 h-6" />
        </a>
        <a
          href={siteConfig.footer.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="hover:opacity-80 transition-opacity"
        >
          <Instagram className="w-6 h-6" />
        </a>
             </div>
    </div>
  )
}

