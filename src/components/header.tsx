"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { navigation } from "@/config/content";
import dynamic from "next/dynamic";
import { Brand } from "./brand";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./ui/sheet";

const Glass = dynamic(() => import("@/vendor/glisse").then(module => module.Glass), {
  ssr: false,
  loading: () => <div className="mast-glass bg-white/95" aria-hidden />,
});

export function Header() {
  const [active, setActive] = useState<string>("home");
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const destination = useRef<string | null>(null);

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id));
    function update() {
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= 112).at(-1);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contact" : current?.id ?? "home");
      setCompact(window.scrollY > 24);
    }
    function onResize() {
      if (window.innerWidth >= 1024) setOpen(false);
      update();
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const links = (mobile = false) => navigation.map(([id, label]) => (
    <a
      key={id}
      href={"#" + id}
      aria-current={active === id ? "location" : undefined}
      onClick={mobile ? () => { destination.current = id; setOpen(false); } : undefined}
    >{label}</a>
  ));

  return (
    <header className="masthead" data-compact={compact}>
      {compact && <Glass aria-hidden className="mast-glass" variant="regular" tint="rgb(255 255 255 / 0.94)" />}
      <div className="frame nav-inner">
        <Brand />
        <noscript><a className="lg:hidden" href="#contact">Get in Touch</a></noscript>
        <nav className="desktop-nav" aria-label="Primary">{links()}</nav>
        <Button asChild size="sm" variant="navy" className="hidden lg:inline-flex">
          <a href="#contact">Get in Touch <ArrowUpRight aria-hidden /></a>
        </Button>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button className="lg:hidden" size="icon" variant="ghost" aria-label="Open menu"><Menu aria-hidden /></Button>
          </SheetTrigger>
          <SheetContent onCloseAutoFocus={(event) => {
            if (destination.current) {
              event.preventDefault();
              const target = document.getElementById(destination.current);
              target?.focus({ preventScroll: true });
              target?.scrollIntoView();
              destination.current = null;
            }
          }}>
            <SheetTitle className="pt-1 text-xl font-semibold">SURELO</SheetTitle>
            <SheetDescription className="sr-only">Choose a section to visit.</SheetDescription>
            <nav className="mobile-nav" aria-label="Mobile">{links(true)}</nav>
            <Button asChild className="mt-8 w-full">
              <a href="#contact" onClick={() => { destination.current = "contact"; setOpen(false); }}>
                Get in Touch <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
