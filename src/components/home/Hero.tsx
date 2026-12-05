"use client";

import { useState, useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { HeroShowcase, type HeroSlideId } from "@/components/home/HeroShowcase";

const DESKTOP_STAGE_WIDTH = 1280;
const DESKTOP_STAGE_HEIGHT = 548;

const HERO_SLIDES: { id: HeroSlideId; title: string; tag: string }[] = [
  {
    id: "erp",
    title: "Revenue, Inventory & Margin Planning",
    tag: "ERP / RRP System",
  },
  {
    id: "crm",
    title: "Enterprise Deal Pipeline & Account Activity",
    tag: "CRM Workspace",
  },
  {
    id: "admin",
    title: "Multi-Tenant Telemetry & Billing Console",
    tag: "Admin Dashboard",
  },
  {
    id: "website",
    title: "Direct-to-Consumer Storefront Platform",
    tag: "Web & Commerce",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const frameRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setStageScale(width / DESKTOP_STAGE_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative lg:min-h-screen flex flex-col items-center justify-start overflow-hidden bg-[#FAF8F5] text-[#141312] pt-28 sm:pt-32 pb-8 lg:pb-0">
      {/* Warm ambient light leak */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <div
          className="absolute top-1/3 left-1/2 w-[120vw] h-[120vh] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: `
              radial-gradient(50% 50% at 50% 50%, rgba(212, 175, 55, 0.08), transparent 70%),
              radial-gradient(40% 40% at 65% 45%, rgba(245, 239, 230, 0.9), transparent 75%),
              radial-gradient(35% 35% at 35% 45%, rgba(235, 229, 220, 0.6), transparent 75%)
            `,
            filter: "blur(50px)",
          }}
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        {/* Large balanced typography */}
        <motion.h1
          variants={itemVariants}
          className="text-[clamp(40px,6.2vw,72px)] font-medium leading-[1.06] tracking-[-0.022em] text-[#141312] text-balance">
          We engineer{" "}
          <em className="font-serif text-[1.08em] font-normal italic leading-[1] text-amber-600">
            scalable
          </em>
          <br />
          software &amp; interfaces
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-6 max-w-[520px] text-[clamp(15px,1.5vw,17px)] font-normal leading-[1.6] tracking-[-0.012em] text-neutral-600 text-balance">
          <span className="font-semibold text-[#141312] shadow-[inset_0_-0.06em_0_0_#d97706]">
            Telos Digital
          </span>{" "}
          partners with founders to ship mission-critical React apps, mobile
          cores, and refined experiences.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#141312] px-6 text-[14px] font-medium text-white shadow-md hover:bg-amber-600 hover:shadow-amber-500/25 transition-all active:scale-[0.97]">
            Start a Project
          </Link>
          <Link
            href="/work"
            className="inline-flex h-11 items-center justify-center rounded-full bg-white/80 border border-black/[0.08] px-6 text-[14px] font-medium text-neutral-800 shadow-sm transition hover:bg-white hover:text-amber-800 hover:border-amber-500/40 active:scale-[0.97]">
            View Work
          </Link>
        </motion.div>
      </motion.div>

      {/* Rotating Hero Showcase Slider */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        className="relative z-10 mx-auto mt-16 w-full max-w-[1400px] px-4 sm:px-6">
        {/* Golden oval glow at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] max-w-[800px] h-[200px] bg-amber-400/25 blur-[90px] rounded-[100%] pointer-events-none z-[-1]" />

        {/* Carousel Container */}
        <div className="relative w-full rounded-t-2xl sm:rounded-t-3xl border-t border-x border-b-0 border-black/[0.08] border-t-amber-500/40 bg-[#141312] shadow-[0_20px_50px_rgba(20,19,18,0.08)] overflow-hidden [mask-image:linear-gradient(to_bottom,black_78%,transparent_100%)]">
          {/* Top Bar Preview Meta */}
          <div className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-2.5 bg-[#141312]/90 border-b border-white/10 backdrop-blur-md text-[10px] sm:text-xs font-mono text-white/80">
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 pr-2">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-amber-400 font-semibold truncate">{HERO_SLIDES[currentSlide].tag}</span>
              <span className="hidden sm:inline text-white/40">—</span>
              <span className="hidden sm:inline text-white/90 font-sans truncate">{HERO_SLIDES[currentSlide].title}</span>
            </div>

            {/* Navigation Dots / Pills */}
            <div className="flex items-center gap-1.5 shrink-0">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 sm:h-2 transition-[width,background-color] duration-300 rounded-full ${
                    idx === currentSlide
                      ? "w-5 sm:w-7 bg-amber-400"
                      : "w-1.5 sm:w-2 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Slide Frame: Exact Scaled Desktop Miniature at Any Viewport */}
          <div
            ref={frameRef}
            className="relative w-full bg-[#141312] overflow-hidden"
            style={{ aspectRatio: `${DESKTOP_STAGE_WIDTH} / ${DESKTOP_STAGE_HEIGHT}` }}
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <motion.div
                  key={slide.id}
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    zIndex: isActive ? 10 : 1,
                  }}
                  transition={{
                    opacity: { duration: 0.35, ease: [0.25, 1, 0.5, 1] },
                  }}
                  className="absolute inset-0 pointer-events-none"
                >
                  <div
                    className="origin-top-left"
                    style={{
                      width: `${DESKTOP_STAGE_WIDTH}px`,
                      height: `${DESKTOP_STAGE_HEIGHT}px`,
                      transform: `scale(${stageScale})`,
                    }}
                  >
                    <HeroShowcase slideId={slide.id} />
                  </div>
                </motion.div>
              );
            })}

            {/* Proportional bottom fade mask */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] z-20 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/45 to-transparent" />
          </div>
        </div>

        {/* Soft warm shadow below image */}
        <div className="absolute -inset-4 z-[-1] mx-auto w-3/4 blur-3xl rounded-[3rem] bg-amber-500/[0.04]" />
      </motion.div>
    </section>
  );
}
