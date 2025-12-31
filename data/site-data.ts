export interface NavigationItem {
  href: string
  label: string
}

export interface SiteConfig {
  name: string
  logo: {
    text: string
    fullName: string
  }
  navigation: NavigationItem[]
  footer: {
    about: string
    navigation: NavigationItem[]
    contact: {
      email: string
    }
    social: {
      facebook: string
      instagram: string
    }
    authorLink: string
  }
}

export const siteConfig: SiteConfig = {
  name: "Модні Новини",
  logo: {
    text: "М",
    fullName: "Модні Новини",
  },
  navigation: [
    { href: "/", label: "Головна" },
    { href: "/news", label: "Новини" },
    { href: "/trends", label: "Тренди" },
    { href: "/archive", label: "Архів" },
    { href: "/about", label: "Про нас" },
  ],
  footer: {
    about: "Модні Новини - провідний український портал про моду, стиль та тренди.",
    navigation: [
      { href: "/", label: "Головна" },
      { href: "/news", label: "Новини" },
      { href: "/trends", label: "Тренди" },
      { href: "/archive", label: "Архів" },
    ],
    contact: {
      email: "sofiia.mazuryk.pp2.2024@lpnua.ua",
    },
    social: {
      facebook: "https://www.facebook.com/UkrainianFashionWeek/?locale=uk_UA",
      instagram: "https://www.instagram.com/ukrainianfashionweek_official/",
    },
    authorLink: "/author",
  },
}
export const socialNetworks = [
  {
    name: "Facebook",
    icon: "facebook",
    followers: "35 тис. підписників",
    url: "https://www.facebook.com/UkrainianFashionWeek/?locale=uk_UA",
  },
  {
    name: "Instagram",
    icon: "instagram",
    followers: "65,3 тис. підписників",
    url: "https://www.instagram.com/ukrainianfashionweek_official/",
  },
]

