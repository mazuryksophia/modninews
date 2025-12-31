import { siteConfig } from "@/data/site-data"

export function FooterAbout() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-4 font-mono">Про портал</h3>
      <p className="text-sm font-mono opacity-90 leading-relaxed">{siteConfig.footer.about}</p>
    </div>
  )
}

