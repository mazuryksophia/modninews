import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react"

interface SocialLink {
  platform: string
  url: string
  icon: LucideIcon
  ariaLabel: string
}

interface SocialLinksProps {
  links?: Partial<{
    github: string
    linkedin: string
    email: string
  }>
  className?: string
}

export function SocialLinks({ links, className = "" }: SocialLinksProps) {
  const socialLinks: SocialLink[] = []

  if (links?.github) {
    socialLinks.push({
      platform: "github",
      url: links.github,
      icon: Github,
      ariaLabel: "GitHub",
    })
  }

  if (links?.linkedin) {
    socialLinks.push({
      platform: "linkedin",
      url: links.linkedin,
      icon: Linkedin,
      ariaLabel: "LinkedIn",
    })
  }

 if (links?.email) {
  const emailUrl =
    links.email.startsWith("http://") ||
    links.email.startsWith("https://") ||
    links.email.startsWith("mailto:")
      ? links.email
      : `mailto:${links.email}`

  socialLinks.push({
    platform: "email",
    url: emailUrl,
    icon: Mail,
    ariaLabel: "Email",
  })
}

  if (socialLinks.length === 0) return null

  return (
    <div className={`flex gap-4 ${className}`}>
      {socialLinks.map((link) => {
        const Icon = link.icon
        return (
          <a
            key={link.platform}
            href={link.url}
            target={
  link.platform === "email" && link.url.startsWith("mailto:")
    ? undefined
    : "_blank"
}
rel={
  link.platform === "email" && link.url.startsWith("mailto:")
    ? undefined
    : "noopener noreferrer"
}
            className="text-primary hover:opacity-80 transition-opacity"
            aria-label={link.ariaLabel}
          >
            <Icon className="w-6 h-6" />
          </a>
        )
      })}
    </div>
  )
}

