import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { team } from "@/config/business";
import { capabilities, copy } from "@/config/content";
import { Button } from "./ui/button";
import { ContactDetails } from "./contact-details";
import { ContactForm } from "./contact-form";

export function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="frame block-pad split about">
      <div className="picture">
        <Image src="/images/business/sydney.webp" alt="Sydney Harbour Bridge and the city skyline" fill fetchPriority="low" sizes="(min-width: 1600px) 720px, (min-width: 900px) 44vw, 90vw" />
      </div>
      <div>
        <p className="label">About SURELO</p>
        <h2 id="about-title">An Australian business with a global outlook</h2>
        {copy.about.map(text => <p className="body-copy" key={text}>{text}</p>)}
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" tabIndex={-1} aria-labelledby="capabilities-title" className="bg-muted">
      <div className="frame block-pad split capabilities">
        <div>
          <p className="label">Capabilities</p>
          <h2 id="capabilities-title">From global sourcing to local distribution</h2>
          <div className="picture">
            <Image src="/images/business/port.webp" alt="Container cranes at a port at sunset" fill fetchPriority="low" sizes="(min-width: 1600px) 640px, (min-width: 900px) 38vw, 90vw" />
          </div>
        </div>
        <div className="services">
          {capabilities.map(([title, detail], i) => (
            <details key={title} name="capability" open={i === 0}>
              <summary>
                <span className="service-number" aria-hidden>0{i + 1}</span>
                {title}
                <Plus aria-hidden />
              </summary>
              <p>{detail}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Partnerships() {
  return (
    <section id="partnerships" tabIndex={-1} aria-labelledby="partnerships-title" className="bg-foreground text-white">
      <div className="frame split partnerships">
        <div>
          <p className="label">Partnerships</p>
          <h2 id="partnerships-title">Your connection to the Australian market</h2>
          {copy.partnerships.map(text => <p className="body-copy" key={text}>{text}</p>)}
          <Button asChild className="mt-8">
            <a href="#contact">Discuss a Partnership <ArrowUpRight aria-hidden /></a>
          </Button>
        </div>
        <Image src="/images/business/connections.webp" alt="" width={1200} height={1200} fetchPriority="low" unoptimized />
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="team" tabIndex={-1} aria-labelledby="team-title" className="frame block-pad">
      <p className="label">Our Team</p>
      <h2 id="team-title">The people behind SURELO</h2>
      <p className="body-copy">{copy.team}</p>
      <ul className="profiles">
        {team.map(member => (
          <li key={member.name}>
            <div className="portrait">
              {member.image ? (
                <Image src={"/images/team/" + member.image} alt={member.name} fill fetchPriority="low"
                  style={{ objectPosition: member.position }}
                  sizes="(min-width: 1024px) 22vw, (min-width: 544px) 44vw, 90vw" />
              ) : <span aria-hidden>{member.name.split(" ").map(part => part[0]).join("")}</span>}
            </div>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="bg-muted">
      <div className="frame block-pad split contact">
        <div>
          <p className="label">Contact</p>
          <h2 id="contact-title">Let’s start a conversation</h2>
          <p className="body-copy">{copy.contact}</p>
          <ContactDetails />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
