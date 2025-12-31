import Link from "next/link"
import { CalendarIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { ArchiveYear } from "@/data/archive-data"

interface ArchiveAccordionProps {
  archiveData: ArchiveYear
}

export function ArchiveAccordion({ archiveData }: ArchiveAccordionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Статті за роками</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {Object.entries(archiveData).map(([year, months]) => (
            <AccordionItem key={year} value={year}>
              <AccordionTrigger className="text-xl font-bold">{year}</AccordionTrigger>
              <AccordionContent>
                <Accordion type="single" collapsible className="w-full">
                  {Object.entries(months).map(([month, articles]) => (
                    <AccordionItem key={month} value={month}>
                      <AccordionTrigger className="font-mono">
                        {month} ({articles.length})
                      </AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-2">
                          {articles.map((article) => (
                            <li key={article.id} className="pl-4 border-l-2 border-primary">
                              <Link href={`/news/${article.id}`} className="hover:text-primary transition-colors">
                                <div className="flex items-start gap-2">
                                  <CalendarIcon className="w-4 h-4 mt-1 flex-shrink-0" />
                                  <div>
                                    <p className="font-mono text-sm font-bold">{article.title}</p>
                                    <p className="font-mono text-xs text-muted-foreground">{article.date}</p>
                                  </div>
                                </div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}

