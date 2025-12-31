import { Mail, MapPin, Phone } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ContactInfo } from "@/data/contact-data"

interface ContactInfoProps {
  contact: ContactInfo
  showMap?: boolean
}

export function ContactInfo({ contact, showMap = false }: ContactInfoProps) {
  return (
    <>
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Контактна інформація</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-mono text-sm font-bold">Email</p>
              <a href={`mailto:${contact.email}`} className="font-mono text-sm text-muted-foreground hover:text-primary">
                {contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-mono text-sm font-bold">Телефон</p>
              <a href={`tel:${contact.phone}`} className="font-mono text-sm text-muted-foreground hover:text-primary">
                {contact.phone}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary mt-1" />
            <div>
              <p className="font-mono text-sm font-bold">Адреса</p>
              <p className="font-mono text-sm text-muted-foreground">
                {contact.address.street}
                <br />
                {contact.address.city}, {contact.address.postalCode}, {contact.address.country}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {showMap && (
        <Card>
          <CardHeader>
            <CardTitle>Як нас знайти</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted">
              <iframe
                src={contact.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Карта офісу на ${contact.address.street}, ${contact.address.city}`}
              />
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}

