import { Card, CardContent } from "@/components/ui/card"
import { SocialLinks } from "@/components/profile/social-links"
import type { Author } from "@/data/author-data"

interface AuthorProfileProps {
  author: Author
  socialLinks?: {
    github?: string
    linkedin?: string
    email?: string
  }
}

export function AuthorProfile({ author, socialLinks }: AuthorProfileProps) {
  return (
    <Card>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center">
            <img src={author.image} alt={author.name} className="w-48 h-48 object-cover mb-4 rounded-lg" />
            <h2 className="text-2xl font-bold mb-2">{author.name}</h2>
            <p className="font-mono text-sm text-muted-foreground mb-4">{author.role}</p>

            <SocialLinks links={socialLinks} />
          </div>

          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Про мене</h3>
            <div className="space-y-4 font-mono text-sm leading-relaxed text-muted-foreground">
              {author.bio.map((paragraph, index) => (
                <p key={index} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 className="text-2xl font-bold mb-4 mt-8">Технології проєкту</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold mb-2 font-mono text-sm">Frontend</h4>
                <ul className="space-y-1 font-mono text-sm text-muted-foreground">
                  {author.technologies.frontend.map((tech, index) => (
                    <li key={index}>• {tech}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2 font-mono text-sm">Особливості</h4>
                <ul className="space-y-1 font-mono text-sm text-muted-foreground">
                  {author.technologies.features.map((feature, index) => (
                    <li key={index}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="text-2xl font-bold mb-4 mt-8">Освіта</h3>
            <div className="space-y-4 font-mono text-sm">
              {author.education.map((edu, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <p className="font-bold">{edu.institution}</p>
                  <p className="text-muted-foreground">
                    {edu.degree}, {edu.period}
                  </p>
                </div>
              ))}

              {author.experience.map((exp, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <p className="font-bold">{exp.position}</p>
                  <p className="text-muted-foreground">
                    {exp.company}, {exp.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

