import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CalendarEvent } from "@/data/events-data"

interface EventsCalendarProps {
  events: CalendarEvent[]
}

export function EventsCalendar({ events }: EventsCalendarProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-mono text-sm tracking-wider uppercase">Календар подій</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 font-mono text-sm">
          {events.map((event, index) => (
            <li key={index} className="flex gap-2">
              <span className="text-primary font-bold">{event.date}</span>
              <span>{event.title}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

