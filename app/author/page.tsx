import { AuthorProfile } from "@/components/profile/author-profile"
import { authorData } from "@/data/author-data"

export default function AuthorPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-8 text-balance">Про автора</h1>
        <AuthorProfile
          author={authorData}
          socialLinks={{
            github: "https://github.com/mazuryksophia",
            linkedin: "https://www.linkedin.com/in/sofiia-mazuryk-185a26306",
            email: "https://mail.google.com/mail/?view=cm&to=sofiia.mazuryk.pp2.2024@lpnua.ua&su=Звернення%20з%20сайту",
          }}
        />
      </div>
    </div>
  )
}
