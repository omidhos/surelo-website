import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About, Capabilities, Partnerships, Team, Contact } from "@/components/sections";
import { Footer } from "@/components/footer";
import { structuredData } from "@/config/site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#home">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Partnerships />
        <Team />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </>
  );
}
