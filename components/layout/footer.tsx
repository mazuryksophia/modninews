import { FooterAbout } from "@/components/layout/footer/footer-about"
import { FooterNavigation } from "@/components/layout/footer/footer-navigation"
import { FooterContact } from "@/components/layout/footer/footer-contact"
import { FooterSocial } from "@/components/layout/footer/footer-social"
import { FooterCopyright } from "@/components/layout/footer/footer-copyright"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <FooterAbout />
          <FooterNavigation />
          <FooterContact />
          <FooterSocial />
        </div>

        <FooterCopyright />
      </div>
    </footer>
  )
}

