export interface ContactInfo {
  email: string
  phone: string
  address: {
    street: string
    city: string
    postalCode: string
    country: string
  }
  mapEmbedUrl: string
}

export const contactData: ContactInfo = {
  email: "sofiia.mazuryk.ppz.2024@lpnu.ua",
  phone: "+38 (044) 123-45-67",
  address: {
    street: "вул. Хрещатик, 1",
    city: "Київ",
    postalCode: "01001",
    country: "Україна",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2540.8576855937434!2d30.52043631571693!3d50.44655597947472!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce56b2456d59%3A0x39cd852457f23e96!2z0KXRgNC10YnQsNGC0LjQuiwg0JrQuNGX0LIsINCj0LrRgNCw0ZfQvdCwLCAwMjAwMA!5e0!3m2!1suk!2sua!4v1639660000000!5m2!1suk!2sua",
}

