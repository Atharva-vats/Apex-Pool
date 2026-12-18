"use client";

import React, { useRef } from "react";
import { CAR_POOLS } from "../data/pools";
import { CarPool } from "../types";
import { PoolCard } from "./PoolCard";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";

interface ShowcaseStripProps {
  selectedCity: string;
  selectedSegment: string;
  onSelectCity: (cityId: string) => void;
  onSelectSegment: (segment: string) => void;
  onInspectPool: (pool: CarPool) => void;
  onJoinPool: (pool: CarPool) => void;
}

export const ShowcaseStrip: React.FC<ShowcaseStripProps> = ({
  selectedSegment,
  onSelectSegment,
  onInspectPool,
  onJoinPool,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -404, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 404, behavior: "smooth" });
    }
  };

  const displayedPools = CAR_POOLS.filter((pool) => {
    if (selectedSegment !== "All Segments" && pool.segment !== selectedSegment) {
      return false;
    }
    return true;
  });

  return (
    <section
      id="active-pools"
      className="w-full section-editorial bg-surface border-b border-line"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="eyebrow">Active groups</p>
            <h2 className="font-serif text-[36px] md:text-[44px] leading-[1.12] tracking-display text-ink-primary">
              Cars open for group buying
            </h2>
            <p className="text-[16px] leading-[1.6] text-ink-secondary max-w-xl">
              Join buyers in your city who are ready to book. Authorized dealerships compete to offer your group the lowest price.
            </p>
          </div>

          {/* Segment Filter & Scroll Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="hidden sm:flex items-center p-1 rounded-full bg-surface-subtle border border-line">
              {["All Segments", "Performance SUV", "Executive Sedan"].map((seg) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => onSelectSegment(seg)}
                  className={`px-4 h-10 rounded-full text-[14px] font-medium transition-colors ${
                    selectedSegment === seg
                      ? "bg-accent text-accent-foreground"
                      : "text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={scrollLeft}
                className="w-12 h-12 rounded-full border border-line bg-surface hover:bg-surface-subtle flex items-center justify-center text-ink-primary transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={scrollRight}
                className="w-12 h-12 rounded-full border border-line bg-surface hover:bg-surface-subtle flex items-center justify-center text-ink-primary transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Showcase */}
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
        >
          {displayedPools.map((pool) => (
            <div key={pool.id} className="snap-start">
              <PoolCard
                pool={pool}
                onInspect={onInspectPool}
                onJoin={onJoinPool}
              />
            </div>
          ))}
        </div>

        {/* Escrow Guarantee Bar */}
        <div className="mt-10 p-6 rounded-card bg-canvas border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-accent shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-[15px] text-ink-secondary leading-[1.6]">
              <span className="font-medium text-ink-primary">
                100% refundable booking token.
              </span>{" "}
              Your token stays safe until you receive an official showroom invoice that matches the promised group discount.
            </p>
          </div>
          <div className="text-[14px] text-ink-muted shrink-0">
            Direct showroom billing · Full brand warranty
          </div>
        </div>
      </div>
    </section>
  );
};
