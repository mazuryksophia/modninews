"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ContactInfo } from "@/components/contact/contact-info"
import { contactData } from "@/data/contact-data"
import { useState } from "react"

export default function AboutPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Дякуємо за повідомлення! Ми зв'яжемося з вами найближчим часом.")
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-5xl font-bold mb-8 text-balance">Про нас</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        <div>
          <img
            src="/fashion-designer-studio-creative-workspace.jpg"
            alt="Модні Новини - команда"
            className="w-full h-64 object-cover mb-6"
          />

          <h2 className="text-3xl font-bold mb-4">Наша місія</h2>
          <div className="space-y-4 font-mono text-sm leading-relaxed text-muted-foreground">
            <p className="text-pretty">
              "Модні Новини" - це провідний український портал, присвячений світу моди, стилю та краси. Ми створюємо
              якісний контент про останні тренди, дизайнерів та події індустрії.
            </p>
            <p className="text-pretty">
              Наша команда складається з досвідчених журналістів, стилістів та фотографів, які щодня працюють над тим,
              щоб надавати вам найактуальнішу інформацію зі світу моди.
            </p>
            <p className="text-pretty">
              Ми віримо, що мода - це не просто одяг, а спосіб самовираження та творчості. Тому наша мета - надихати вас
              створювати свій унікальний стиль.
            </p>
          </div>

          <h2 className="text-3xl font-bold mb-4 mt-8">Наші досягнення</h2>
          <ul className="space-y-2 font-mono text-sm">
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Понад 100,000 читачів щомісяця</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Партнери Ukrainian Fashion Week</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Співпраця з провідними українськими брендами</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Ексклюзивні інтерв'ю з дизайнерами</span>
            </li>
          </ul>
        </div>

        <div>
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Зв'яжіться з нами</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block font-mono text-sm mb-2">
                    Ім'я
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-input bg-background font-mono text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-mono text-sm mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-input bg-background font-mono text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-mono text-sm mb-2">
                    Повідомлення
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 border border-input bg-background font-mono text-sm resize-none"
                    required
                  />
                </div>

                <Button type="submit" className="w-full font-mono">
                  Надіслати
                </Button>
              </form>
            </CardContent>
          </Card>

          <ContactInfo contact={contactData} showMap={true} />
        </div>
      </div>
    </div>
  )
}
