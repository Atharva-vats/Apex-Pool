"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MemberAccessModal } from "@/components/MemberAccessModal";
import { CAR_POOLS, CITIES } from "@/data/pools";
import { formatINR } from "@/lib/utils";
import { ArrowRight, RotateCcw } from "lucide-react";

export default function ExplorePage() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedFuel, setSelectedFuel] = useState<string>("all");
  const [selectedPriceBracket, setSelectedPriceBracket] = useState<string>("all");
  const [isMemberAccessOpen, setIsMemberAccessOpen] = useState(false);

  const brands = useMemo(() => {
    const list = Array.from(new Set(CAR_POOLS.map((c) => c.make)));
    return ["all", ...list];
  }, []);

  const fuelTypes = ["all", "Petrol", "Diesel", "EV", "Hybrid"];

  const priceBrackets = [
    { id: "all", label: "All brackets" },
    { id: "10-15", label: "₹10L – ₹15L", min: 1000000, max: 1500000 },
    { id: "15-25", label: "₹15L – ₹25L", min: 1500000, max: 2500000 },
    { id: "25+", label: "₹25L+", min: 2500000, max: Infinity },
  ];

  const filteredCars = useMemo(() => {
    return CAR_POOLS.filter((car) => {
      if (selectedCity !== "all") {
        if (!car.availableCities.includes(selectedCity) && car.activeCity !== selectedCity) {
          return false;
        }
      }
      if (selectedBrand !== "all" && car.make !== selectedBrand) {
        return false;
      }
      if (selectedFuel !== "all") {
        if (car.fuelType !== selectedFuel && !car.availableFuels.includes(selectedFuel as any)) {
          return false;
        }
      }
      if (selectedPriceBracket !== "all") {
        const bracket = priceBrackets.find((b) => b.id === selectedPriceBracket);
        if (bracket && bracket.min !== undefined && bracket.max !== undefined) {
          if (car.basePrice < bracket.min || car.basePrice > bracket.max) {
            return false;
          }
        }
      }
      return true;
    });
  }, [selectedCity, selectedBrand, selectedFuel, selectedPriceBracket]);

  const resetFilters = () => {
    setSelectedCity("all");
    setSelectedBrand("all");
    setSelectedFuel("all");
    setSelectedPriceBracket("all");
  };

  const isAnyFilterActive =
    selectedCity !== "all" ||
    selectedBrand !== "all" ||
    selectedFuel !== "all" ||
    selectedPriceBracket !== "all";

  return (
    <div className="min-h-screen bg-canvas text-ink-primary font-sans">
      <Navbar
        onOpenMemberAccess={() => setIsMemberAccessOpen(true)}
        activeCity={selectedCity === "all" ? "delhi-ncr" : selectedCity}
        onSelectCity={(cityId) => setSelectedCity(cityId)}
      />

      <main className="pt-32 pb-[72px] md:pt-40 md:pb-[120px]">
        <div className="container-editorial">
          {/* Header */}
          <div className="mb-12 space-y-4">
            <p className="eyebrow">National Fleet Inventory</p>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <h1 className="font-serif text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] tracking-display text-ink-primary">
                  Syndicate showroom
                </h1>
                <p className="text-[16px] leading-[1.6] text-ink-secondary max-w-2xl">
                  Browse active buyer cohorts with verified dealership tenders. Reserve an allocation with a 100% refundable escrow token.
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="text-[14px] text-ink-secondary tabular-nums">
                  Showing <span className="font-medium text-ink-primary">{filteredCars.length}</span> of {CAR_POOLS.length} cohorts
                </span>
                {isAnyFilterActive && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="btn-secondary h-10 px-4 text-[14px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Filter Surface */}
          <div className="card-editorial p-6 mb-12 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* City Filter */}
              <div className="space-y-2.5">
                <div className="text-[13px] font-medium text-ink-secondary">City hub</div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCity("all")}
                    className={`h-10 px-4 rounded-full text-[14px] font-medium border transition-colors ${
                      selectedCity === "all"
                        ? "bg-accent text-accent-foreground border-accent"
                        : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle hover:text-ink-primary"
                    }`}
                  >
                    All metros
                  </button>
                  {CITIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCity(c.id)}
                      className={`h-10 px-4 rounded-full text-[14px] font-medium border transition-colors ${
                        selectedCity === c.id
                          ? "bg-accent text-accent-foreground border-accent"
                          : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle hover:text-ink-primary"
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Filter */}
              <div className="space-y-2.5">
                <div className="text-[13px] font-medium text-ink-secondary">Manufacturer</div>
                <div className="flex flex-wrap items-center gap-2">
                  {brands.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setSelectedBrand(b)}
                      className={`h-10 px-4 rounded-full text-[14px] font-medium border transition-colors ${
                        selectedBrand === b
                          ? "bg-accent text-accent-foreground border-accent"
                          : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle hover:text-ink-primary"
                      }`}
                    >
                      {b === "all" ? "All brands" : b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-line pt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Fuel Filter */}
              <div className="space-y-2.5">
                <div className="text-[13px] font-medium text-ink-secondary">Powertrain</div>
                <div className="flex flex-wrap items-center gap-2">
                  {fuelTypes.map((fuel) => (
                    <button
                      key={fuel}
                      type="button"
                      onClick={() => setSelectedFuel(fuel)}
                      className={`h-10 px-4 rounded-full text-[14px] font-medium border transition-colors ${
                        selectedFuel === fuel
                          ? "bg-accent text-accent-foreground border-accent"
                          : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle hover:text-ink-primary"
                      }`}
                    >
                      {fuel === "all" ? "All fuels" : fuel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Bracket Filter */}
              <div className="space-y-2.5">
                <div className="text-[13px] font-medium text-ink-secondary">
                  Price bracket (Ex-showroom)
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {priceBrackets.map((bracket) => (
                    <button
                      key={bracket.id}
                      type="button"
                      onClick={() => setSelectedPriceBracket(bracket.id)}
                      className={`h-10 px-4 rounded-full text-[14px] font-medium border transition-colors tabular-nums ${
                        selectedPriceBracket === bracket.id
                          ? "bg-accent text-accent-foreground border-accent"
                          : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle hover:text-ink-primary"
                      }`}
                    >
                      {bracket.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Showroom Grid */}
          {filteredCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {filteredCars.map((car, idx) => {
                  const fillPercent = Math.min(
                    100,
                    Math.round((car.currentBuyers / car.targetBuyers) * 100)
                  );
                  const exShowroomLakh = (car.basePrice / 100000).toFixed(2);
                  const syndicateLakh = (
                    (car.basePrice - car.currentDiscount) /
                    100000
                  ).toFixed(2);

                  return (
                    <motion.article
                      key={car.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="card-editorial overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div>
                        {/* Studio Car Image */}
                        <div className="relative w-full aspect-[16/10] bg-surface-subtle border-b border-line">
                          <Image
                            src={car.imageUrl}
                            alt={`${car.make} ${car.model}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 400px"
                          />
                        </div>

                        <div className="p-6 space-y-5">
                          {/* Header */}
                          <div>
                            <div className="flex items-center justify-between text-[13px] text-ink-muted tabular-nums mb-1.5">
                              <span>
                                {car.make} · {car.fuelType}
                              </span>
                              <span>{car.daysRemaining} days left</span>
                            </div>
                            <h2 className="font-serif text-[28px] leading-[1.12] tracking-display text-ink-primary">
                              {car.model}
                            </h2>
                            <p className="text-[14px] text-ink-secondary mt-1">
                              {car.variant}
                            </p>
                          </div>

                          {/* Savings & Quorum */}
                          <div className="p-4 rounded-input bg-canvas border border-line space-y-3">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[14px] text-ink-secondary">
                                Unlocked savings
                              </span>
                              <span className="text-[17px] font-semibold text-accent tabular-nums">
                                {formatINR(car.currentDiscount)} off
                              </span>
                            </div>

                            <div className="space-y-1.5">
                              <div className="w-full h-1.5 rounded-full bg-line overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-accent transition-all duration-500"
                                  style={{ width: `${fillPercent}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[13px] text-ink-muted tabular-nums">
                                <span>
                                  {car.currentBuyers} / {car.targetBuyers} buyers locked
                                </span>
                                <span>{fillPercent}% filled</span>
                              </div>
                            </div>
                          </div>

                          {/* Lakh Price Comparison */}
                          <div className="flex items-baseline justify-between pt-1">
                            <div>
                              <div className="text-[13px] text-ink-muted">Ex-showroom</div>
                              <div className="text-[15px] text-ink-secondary line-through tabular-nums">
                                ₹{exShowroomLakh} L
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-[13px] text-ink-muted">Syndicate target</div>
                              <div className="text-[20px] font-semibold text-ink-primary tabular-nums">
                                ₹{syndicateLakh} L
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-4 border-t border-line">
                        <Link href={`/pool/${car.id}`} className="btn-primary w-full">
                          <span>Enter Deal Room</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="card-editorial p-12 text-center max-w-lg mx-auto space-y-4">
              <h3 className="font-serif text-[28px] text-ink-primary">
                No cohorts match your filters
              </h3>
              <p className="text-[15px] text-ink-secondary leading-[1.6]">
                Try adjusting your city, powertrain, or price bracket selection to view available pools.
              </p>
              <button type="button" onClick={resetFilters} className="btn-primary">
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />

      <MemberAccessModal
        isOpen={isMemberAccessOpen}
        onClose={() => setIsMemberAccessOpen(false)}
      />
    </div>
  );
}
