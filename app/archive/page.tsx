"use client"

import { Calendar } from "@/components/calendar/calendar"
import { ArchiveAccordion } from "@/components/archive/archive-accordion"
import { EventsCalendar } from "@/components/archive/events-calendar"
import { archiveData } from "@/data/archive-data"
import { calendarEvents } from "@/data/events-data"

export default function ArchivePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-8 text-balance">Архів статей</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ArchiveAccordion archiveData={archiveData} />
        </div>

        <div>
          <Calendar />
          <EventsCalendar events={calendarEvents} />
        </div>
      </div>
    </div>
  )
}
