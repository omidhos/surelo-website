import { ArrowUp } from "lucide-react";
import { business } from "@/config/business";
import { copy, navigation } from "@/config/content";
import { Brand } from "./brand";
import { ContactDetails } from "./contact-details";

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="frame">
        <div className="footer-main">
          <div>
            <Brand />
            <p>{copy.footer}</p>
          </div>
          <nav aria-label="Footer">{navigation.map(([id, label]) => <a key={id} href={"#" + id}>{label}</a>)}</nav>
          <ContactDetails />
          <a className="back-top" aria-label="Back to top" href="#home"><ArrowUp aria-hidden /></a>
        </div>
        <div className="footer-base">
          <p>© {business.foundingYear}–{new Date().getFullYear()} {business.name}</p>
          <p>ABN {business.abn} · {business.registration}</p>
        </div>
      </div>
    </footer>
  );
}
