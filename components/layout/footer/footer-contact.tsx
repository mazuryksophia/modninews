import { Mail } from "lucide-react"
import { siteConfig } from "@/data/site-data"

export function FooterContact() {
  return (
    <div>
      <h3 className="font-bold text-lg mb-4 font-mono">Контакти</h3>
      <ul className="space-y-2 font-mono text-sm">
        <li className="flex items-center gap-2">
          <Mail className="w-4 h-4" />
          <a
            href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
              siteConfig.footer.contact.email
            )}&su=${encodeURIComponent("Звернення з сайту")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Написати нам
          </a>
        </li>
      </ul>
    </div>
  )
}


