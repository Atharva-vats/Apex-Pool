"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CITIES } from "../data/pools";

interface HeroProps {
  selectedCity: string;
  onSelectCity: (cityId: string) => void;
  selectedSegment: string;
  onSelectSegment: (segment: string) => void;
  onEnterPools: () => void;
}

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = (step: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: step * 0.08, ease: EASE },
});

const HERO_STATS = [
  { value: "₹4.82 Cr", caption: "Saved collectively" },
  { value: "₹86,500", caption: "Average saving", highlight: true },
  { value: "100%", caption: "Authorized dealers" },
];

const AVATAR_INITIALS = [
  { label: "RM", bg: "bg-accent text-accent-foreground" },
  { label: "AK", bg: "bg-ink-primary text-surface" },
  { label: "PS", bg: "bg-surface-subtle text-ink-primary" },
  { label: "VN", bg: "bg-savings text-accent-foreground" },
];

export const Hero: React.FC<HeroProps> = ({ selectedCity }) => {
  const currentCityObj = CITIES.find((c) => c.id === selectedCity) || CITIES[0];

  return (
    <>
      <section className="w-full bg-canvas pt-32 pb-[72px] md:pt-40 md:pb-[96px] border-b border-line">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-5 flex flex-col items-start space-y-6">
              <motion.p {...fadeUp(0)} className="eyebrow">
                Group car buying · {currentCityObj.name}
              </motion.p>

              <motion.h1
                {...fadeUp(1)}
                className="font-serif text-[48px] sm:text-[64px] lg:text-[80px] leading-[1.02] tracking-display text-ink-primary"
              >
                Buy your car together. Pay less.
              </motion.h1>

              <motion.p
                {...fadeUp(2)}
                className="text-[18px] leading-[1.6] text-ink-secondary max-w-[460px]"
              >
                Join other buyers in your city who want the same car. Dealers compete for your group, and everyone gets the best price.
              </motion.p>

              <motion.div
                {...fadeUp(3)}
                className="pt-2 flex flex-wrap items-center gap-6"
              >
                <Link href="/explore" className="btn-primary">
                  Browse cars
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 text-[15px] font-medium text-ink-primary hover:text-accent transition-colors group"
                >
                  <span>See how it works</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            </div>

            {/* Right Column: One Large Wide-Crop Car Photo with 24px Radius */}
            <motion.div {...fadeUp(4)} className="lg:col-span-7">
              <div className="relative w-full aspect-[16/10] rounded-[24px] overflow-hidden bg-surface-subtle border border-line shadow-soft">
                <Image
                  src="/images/hero-xuv700.jpg"
                  alt="Mahindra XUV700 AX7L SUV"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 700px"
                />

                {/* Single Glass Card */}
                <motion.div
                  {...fadeUp(5)}
                  className="absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 bg-surface/90 backdrop-blur-md border border-line rounded-card shadow-soft px-4 py-3.5 space-y-2"
                >
                  <div className="text-[14px] font-medium text-ink-primary tabular-nums">
                    XUV700 AX7L ·{" "}
                    <span className="text-accent font-semibold">
                      You save ₹1,12,000
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center -space-x-2">
                      {AVATAR_INITIALS.map((avatar) => (
                        <span
                          key={avatar.label}
                          className={`w-6 h-6 rounded-full border border-surface text-[10px] font-medium flex items-center justify-center ${avatar.bg}`}
                        >
                          {avatar.label}
                        </span>
                      ))}
                    </div>
                    <span className="text-[13px] text-ink-secondary tabular-nums">
                      38 buyers joined
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Row of 3 Stats Below Hero */}
      <section className="w-full bg-canvas border-b border-line py-10 md:py-12">
        <div className="container-editorial">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {HERO_STATS.map((stat, idx) => (
              <motion.div
                key={stat.caption}
                {...fadeUp(idx + 3)}
                className="py-5 sm:py-0 sm:px-10 first:pt-0 last:pb-0 sm:first:pl-0 sm:last:pr-0"
              >
                <div
                  className={`font-serif text-[36px] sm:text-[44px] leading-[1.08] tracking-display tabular-nums ${
                    stat.highlight ? "text-accent" : "text-ink-primary"
                  }`}
                >
                  {stat.value}
                </div>
                <div className="text-[14px] text-ink-muted mt-1.5">
                  {stat.caption}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
