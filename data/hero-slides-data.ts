export interface HeroSlide {
  id: number
  title: string
  description: string
  image: string
  link: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Весняні тренди 2025",
    description: "Відкрийте для себе найактуальніші образи весняного сезону",
    image: "/spring-fashion-runway-models-pastel-colors.jpg",
    link: "/news/1",
  },
  {
    id: 2,
    title: "Український бренд на Тижні моди",
    description: "Вітчизняні дизайнери підкорюють світові подіуми",
    image: "/fashion-show-runway-elegant-dresses.jpg",
    link: "/news/2",
  },
  {
    id: 3,
    title: "Екологічна мода",
    description: "Як sustainable fashion змінює індустрію",
    image: "/sustainable-eco-fashion-natural-fabrics.jpg",
    link: "/news/3",
  },
]

