type Contact = {
  email: string;
  phone: string;
  location: string;
  streetAddress?: string;
  social?: { name: string; href: string }[];
};

export const contact: Contact = {
  email: "Surush.Sartepe@gmail.com",
  phone: "+61 431 111 011",
  location: "Sydney, NSW 2067, Australia",
};

export const business = {
  name: "SURELO",
  foundingYear: 2022,
  abn: "80 271 703 436",
  registration: "Individual / Sole Trader",
  emailLink: "mailto:" + contact.email,
  phoneLink: "tel:" + contact.phone.replaceAll(" ", ""),
  description: "SURELO is a Sydney-based Australian business specialising in international trade, product sourcing, imports, wholesale distribution and e-commerce.",
};

export type Member = {
  name: string;
  role: string;
  image?: string;
  position: string;
};

export const team: Member[] = [
  { name: "Surush Sartepe", role: "Founder & CEO", image: "surush.webp", position: "50% 30%" },
  { name: "Pedram Joodi", role: "Business Partner & COO", image: "pedram.webp", position: "50% 20%" },
  { name: "Pouria Khorrami Far", role: "Business Development Manager", image: "pouria.webp", position: "50% 30%" },
  { name: "Omid Hosseini", role: "CTO, Digital & Web Development Manager", image: "omid.webp", position: "50% 35%" },
];
