export interface ArchiveArticle {
  id: number
  title: string
  date: string
}

export interface ArchiveMonth {
  [month: string]: ArchiveArticle[]
}

export interface ArchiveYear {
  [year: string]: ArchiveMonth
}

export const archiveData: ArchiveYear = {
  "2025": {
    Грудень: [
      { id: 1, title: "Колекція весна-літо: найяскравіші покази", date: "15 грудня" },
      { id: 2, title: "Аксесуари сезону: що носити взимку", date: "14 грудня" },
      { id: 3, title: "Інтерв'ю з українським дизайнером", date: "13 грудня" },
    ],
    Листопад: [
      { id: 4, title: "Осінні тренди в українській моді", date: "28 листопада" },
      { id: 5, title: "Як поєднувати кольори в гардеробі", date: "20 листопада" },
    ],
    Жовтень: [
      { id: 6, title: "Тиждень моди в Парижі: основні підсумки", date: "15 жовтня" },
      { id: 7, title: "Sustainable fashion: нові ініціативи", date: "8 жовтня" },
    ],
  },
  "2024": {
    Грудень: [
      { id: 8, title: "Підсумки року: найяскравіші події", date: "31 грудня" },
      { id: 9, title: "Новорічний look: ідеї від стилістів", date: "20 грудня" },
    ],
    Листопад: [{ id: 10, title: "Тренди зимового сезону 2024-2025", date: "25 листопада" }],
  },
}

