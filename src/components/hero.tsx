"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { useAnimate } from "motion/react-mini";
import { copy, slides } from "@/config/content";
import { Button } from "./ui/button";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(0);
  const [gallery, animate] = useAnimate<HTMLDivElement>();
  const slide = slides[index];
  const change = (step: number) => setIndex(value => (value + step + slides.length) % slides.length);

  return (
    <section id="home" tabIndex={-1} aria-labelledby="headline" className="hero">
      <div ref={gallery}>
        {slides.map(({ image }, i) => (i === index || i === visible) && (
          <div className="hero-media" data-slide={image} key={image}>
            <Image
              data-glisse-backdrop="" src={"/images/business/" + image + ".webp"}
              alt="" fill sizes="(max-width: 759px) 125vw, (max-width: 1023px) 120vw, 100vw"
              quality={75} loading="eager" fetchPriority="high"
              onLoad={({ currentTarget }) => {
                if (i !== index || i === visible) return;
                setVisible(i);
                if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  animate(currentTarget, { opacity: [0.55, 1] }, { duration: 0.26 });
                }
              }}
              onError={() => { if (i === index) setIndex(visible); }}
            />
          </div>
        ))}
      </div>
      <div className="frame hero-inner">
        <div className="hero-copy">
          <h1 id="headline">Connecting Global<br /> Supply with<br /> Australian Markets<span>.</span></h1>
          <p>{copy.hero}</p>
          <div className="hero-actions">
            <Button asChild><a href="#contact">Partner With Us <ArrowUpRight aria-hidden /></a></Button>
            <Button asChild variant="outline"><a href="#capabilities">Explore Our Capabilities <ArrowDown aria-hidden /></a></Button>
          </div>
        </div>
        <div className="hero-bottom">
          <p className="inline-flex items-center gap-2"><MapPin aria-hidden />Sydney, Australia</p>
          <div className="gallery" role="group" aria-label="Trade images">
            <button type="button" aria-label="Previous image" onClick={() => change(-1)}><ArrowLeft aria-hidden /></button>
            <span className="image-position" aria-hidden>
              0{index + 1} <span /> 0{slides.length}
              <i style={{transform: "translateX(" + index * 100 + "%)"}} />
            </span>
            <span className="sr-only" aria-live="polite">{index + 1} of {slides.length}. {slide.description}</span>
            <button type="button" aria-label="Next image" onClick={() => change(1)}><ArrowRight aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
