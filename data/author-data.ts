export interface Author {
  name: string
  role: string
  image: string
  bio: string[]
  technologies: {
    frontend: string[]
    features: string[]
  }
  education: {
    institution: string
    degree: string
    period: string
  }[]
  experience: {
    position: string
    company: string
    period: string
  }[]
}

export const authorData: Author = {
  name: "Мазурик Софія",
  role: "Студентка Львівської Політехніки",
  image: "/author.jpeg",
  bio: [
    "Вітаю! Мене звуть Софія, і я веб-розробник зі Львова. Створення цього сайту було цікавим проєктом, який дозволив мені застосувати сучасні технології веб-розробки.",
    "Я спеціалізуюся на фронтенд-розробці з використанням React, Next.js та TypeScript. Мені подобається створювати красиві та функціональні веб-додатки, які надають чудовий користувацький досвід.",
    "У вільний час я захоплююся фотографією, подорожами та вивченням нових технологій. Завжди відкрита до нових проєктів та співпраці!",
  ],
  technologies: {
    frontend: ["Next.js", "React", "TypeScript", "CSS"],
    features: ["Адаптивний дизайн", "Інтерактивні елементи", "Інтеграція з API"],
  },
  education: [
    {
      institution: "Технологічний фаховий коледж від Національного університету 'Львівська Політехніка'",
      degree: "Молодший бакалавр комп'ютерних наук",
      period: "2021-2025",
    },
  ],
  experience: [
    {
      position: "Національний університет 'Львівська Політехніка'",
      company: "Бакалавр комп'ютерних наук",
      period: "2025 - теперішній час",
    },
  ],
}

