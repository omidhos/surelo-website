"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { copy, slides } from "@/config/content";
import { Button } from "./ui/button";

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const slide = slides[index];
  const change = (step: number) => setIndex(value => (value + step + slides.length) % slides.length);

  return (
    <section id="home" tabIndex={-1} aria-labelledby="headline" className="hero">
      <AnimatePresence initial={false}>
        <motion.div
          className="hero-media" data-slide={slide.image} key={slide.image}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.3 }}
        >
          <Image
            data-glisse-backdrop="" src={"/images/business/" + slide.image + ".webp"}
            alt="" fill sizes="(max-width: 760px) 140vw, 100vw"
            quality={85} preload={index === 0} loading={index ? "eager" : undefined}
          />
        </motion.div>
      </AnimatePresence>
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
