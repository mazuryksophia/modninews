import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { socialMediaPlatforms } from "@/data/widgets-data"

export function SocialFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono text-sm tracking-wider uppercase">Ми в соцмережах</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {socialMediaPlatforms.map((platform) => {
            const Icon = platform.icon
            return (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-secondary hover:bg-secondary/80 transition-colors"
              >
                <Icon className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-mono text-sm font-bold">{platform.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{platform.followers}</p>
                </div>
              </a>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}

