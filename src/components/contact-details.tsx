import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { business, contact } from "@/config/business";

export function ContactDetails({ children }: { children?: ReactNode }) {
  return (
    <address className="details">
      <a href={business.emailLink}><Mail aria-hidden />{contact.email}</a>
      <a href={business.phoneLink}><Phone aria-hidden />{contact.phone}</a>
      <p><MapPin aria-hidden />{[contact.streetAddress, contact.location].filter(Boolean).join(", ")}</p>
      {contact.social?.map(({ name, href }) => <a key={name} href={href}>{name}</a>)}
      {children}
    </address>
  );
}
