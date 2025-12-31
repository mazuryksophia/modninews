import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface EmptyStateProps {
  icon?: LucideIcon
  title?: string
  message: string
  action?: {
    label: string
    href: string
  }
}

export function EmptyState({ icon: Icon, title, message, action }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      {Icon && <Icon className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />}
      {title && <h3 className="text-xl font-bold mb-2">{title}</h3>}
      <p className="text-xl text-muted-foreground font-mono mb-4">{message}</p>
      {action && (
        <Link href={action.href}>
          <Button variant="outline" className="font-mono">
            {action.label}
          </Button>
        </Link>
      )}
    </div>
  )
}

