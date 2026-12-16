"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Car, ArrowRight, ChevronDown, Check } from "lucide-react";
import { CITIES } from "../data/pools";

interface HeroProps {
  selectedCity: string;
  onSelectCity: (cityId: string) => void;
  selectedSegment: string;
  onSelectSegment: (segment: string) => void;
  onEnterPools: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  selectedCity,
  onSelectCity,
  selectedSegment,
  onSelectSegment,
  onEnterPools,
}) => {
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isSegmentDropdownOpen, setIsSegmentDropdownOpen] = useState(false);

  const segments = [
    "All Segments",
    "Performance SUV",
    "Executive Sedan",
    "Luxury Compact",
  ];

  const currentCityObj = CITIES.find((c) => c.id === selectedCity) || CITIES[0];

  return (
    <section className="relative w-full bg-canvas pt-32 pb-[72px] md:pt-40 md:pb-[120px] border-b border-line">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Headline & Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col space-y-6"
          >
            <p className="eyebrow">
              Collective Acquisition · {currentCityObj.name}
            </p>

            <h1 className="font-serif text-[44px] sm:text-[56px] lg:text-[72px] xl:text-[80px] leading-[1.02] tracking-display text-ink-primary">
              Buy together. Command fleet pricing.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.6] text-ink-secondary max-w-lg">
              We aggregate verified buyers in your city to negotiate{" "}
              <span className="text-accent font-semibold tabular-nums">
                ₹40,000 to ₹1,20,000+ off
              </span>{" "}
              authorized dealership quotes through direct fleet tenders.
            </p>

            {/* Restrained Metric Row */}
            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-line max-w-lg">
              <div>
                <div className="text-[22px] sm:text-[24px] font-semibold text-ink-primary tabular-nums">
                  ₹4.82 Cr
                </div>
                <div className="text-[14px] text-ink-muted mt-0.5">
                  Volume locked
                </div>
              </div>
              <div>
                <div className="text-[22px] sm:text-[24px] font-semibold text-accent tabular-nums">
                  ₹86,500
                </div>
                <div className="text-[14px] text-ink-muted mt-0.5">
                  Average savings
                </div>
              </div>
              <div>
                <div className="text-[22px] sm:text-[24px] font-semibold text-ink-primary tabular-nums">
                  100%
                </div>
                <div className="text-[14px] text-ink-muted mt-0.5">
                  OEM invoiced
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Studio Car Presentation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="card-editorial overflow-hidden bg-surface">
              <div className="relative w-full aspect-[16/10] bg-surface-subtle">
                <Image
                  src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1400&q=85"
                  alt="Mahindra XUV700 AX7L AWD"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              </div>
              <div className="p-6 flex items-center justify-between gap-4 border-t border-line">
                <div>
                  <div className="text-[15px] font-medium text-ink-primary">
                    Mahindra XUV700 AX7L AWD
                  </div>
                  <div className="text-[14px] text-ink-secondary tabular-nums">
                    22 of 25 buyers locked · Closes in 2 days
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[14px] text-ink-muted">Unlocked cut</div>
                  <div className="text-[18px] font-semibold text-accent tabular-nums">
                    ₹1,12,000 off
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Interactive Selector Dock */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 md:mt-16 card-editorial p-3 sm:p-4"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Control 1: City Selector */}
            <div className="relative flex-1">
              <button
                type="button"
                onClick={() => {
                  setIsCityDropdownOpen(!isCityDropdownOpen);
                  setIsSegmentDropdownOpen(false);
                }}
                className="w-full h-14 px-4 rounded-input bg-surface-subtle hover:bg-canvas border border-line flex items-center justify-between gap-3 text-left transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MapPin className="w-4 h-4 text-accent shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[12px] text-ink-muted">Metro hub</div>
                    <div className="text-[15px] font-medium text-ink-primary truncate tabular-nums">
                      {currentCityObj.name} · {currentCityObj.activeSyndicates} pools
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${
                    isCityDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isCityDropdownOpen && (
                <div className="absolute left-0 bottom-full mb-2 w-full sm:w-80 card-editorial p-2 z-50">
                  <div className="px-3 py-2 text-[12px] text-ink-muted border-b border-line">
                    Select metro territory
                  </div>
                  <div className="mt-1 space-y-1">
                    {CITIES.map((city) => (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => {
                          onSelectCity(city.id);
                          setIsCityDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-input text-left transition-colors ${
                          selectedCity === city.id
                            ? "bg-surface-subtle text-ink-primary"
                            : "hover:bg-canvas text-ink-secondary"
                        }`}
                      >
                        <div>
                          <div className="text-[14px] font-medium text-ink-primary">
                            {city.name}
                          </div>
                          <div className="text-[13px] text-ink-muted">
                            {city.tagline}
                          </div>
                        </div>
                        <span className="text-[13px] font-medium text-accent tabular-nums shrink-0 ml-2">
                          {city.totalSavingsSecured}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Control 2: Segment Selector */}
            <div className="relative flex-1">
              <button
                type="button"
                onClick={() => {
                  setIsSegmentDropdownOpen(!isSegmentDropdownOpen);
                  setIsCityDropdownOpen(false);
                }}
                className="w-full h-14 px-4 rounded-input bg-surface-subtle hover:bg-canvas border border-line flex items-center justify-between gap-3 text-left transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Car className="w-4 h-4 text-ink-secondary shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[12px] text-ink-muted">Vehicle segment</div>
                    <div className="text-[15px] font-medium text-ink-primary truncate">
                      {selectedSegment}
                    </div>
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${
                    isSegmentDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isSegmentDropdownOpen && (
                <div className="absolute left-0 bottom-full mb-2 w-full sm:w-64 card-editorial p-2 z-50">
                  <div className="px-3 py-2 text-[12px] text-ink-muted border-b border-line">
                    Filter by vehicle category
                  </div>
                  <div className="mt-1 space-y-1">
                    {segments.map((segment) => (
                      <button
                        key={segment}
                        type="button"
                        onClick={() => {
                          onSelectSegment(segment);
                          setIsSegmentDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-3 rounded-input text-left transition-colors text-[14px] ${
                          selectedSegment === segment
                            ? "bg-surface-subtle text-ink-primary font-medium"
                            : "hover:bg-canvas text-ink-secondary"
                        }`}
                      >
                        <span>{segment}</span>
                        {selectedSegment === segment && (
                          <Check className="w-4 h-4 text-accent" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Control 3: Primary CTA */}
            <button
              type="button"
              onClick={onEnterPools}
              className="btn-primary sm:px-8 shrink-0"
            >
              <span>Enter Active Pools</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
