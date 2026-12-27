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

export const Hero: React.FC<HeroProps> = ({ selectedCity }) => {
  const currentCityObj = CITIES.find((c) => c.id === selectedCity) || CITIES[0];

  return (
    <section className="w-full bg-canvas pt-32 pb-[72px] md:pt-40 md:pb-[120px] border-b border-line">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start space-y-6"
          >
            <p className="eyebrow">Group car buying · {currentCityObj.name}</p>

            <h1 className="font-serif text-[48px] sm:text-[64px] lg:text-[80px] leading-[1.02] tracking-display text-ink-primary">
              Buy your car together. Pay less.
            </h1>

            <p className="text-[18px] leading-[1.6] text-ink-secondary max-w-[460px]">
              Join other buyers in your city who want the same car. Dealers compete for your group, and everyone gets the best price.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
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
            </div>
          </motion.div>

          {/* Right Column: One Large Wide-Crop Car Photo with 24px Radius */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative w-full aspect-[16/10] rounded-[24px] overflow-hidden bg-surface-subtle border border-line shadow-soft">
              <Image
                src="/images/hero-xuv700.jpg"
                alt="Mahindra XUV700 SUV"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 700px"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
