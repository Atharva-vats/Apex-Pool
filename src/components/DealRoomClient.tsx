"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { UpiCheckoutModal } from "@/components/UpiCheckoutModal";
import { MemberAccessModal } from "@/components/MemberAccessModal";
import { useSyndicateStore } from "@/context/SyndicateStore";
import { formatINR } from "@/lib/utils";
import { ArrowLeft, Check, CheckCircle2, Lock } from "lucide-react";

interface DealRoomClientProps {
  id: string;
}

export function DealRoomClient({ id }: DealRoomClientProps) {
  const { getPoolById, incrementBuyers } = useSyndicateStore();
  const car = getPoolById(id);

  const [selectedVariantIndex, setSelectedVariantIndex] = useState(1);
  const [selectedFuel, setSelectedFuel] = useState<string>(car.fuelType);
  const [selectedCity, setSelectedCity] = useState<string>(car.activeCity);
  const [selfInsureSavings, setSelfInsureSavings] = useState(true);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isMemberAccessOpen, setIsMemberAccessOpen] = useState(false);
  const [hasUserLockedSpot, setHasUserLockedSpot] = useState(false);

  const [timeLeft, setTimeLeft] = useState({
    days: car.daysRemaining,
    hours: 14,
    minutes: 38,
    seconds: 42,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const variants = car.variantsList || [
    { name: car.variant, price: car.basePrice, transmission: "Automatic", fuel: car.fuelType },
  ];

  const currentVariant = variants[selectedVariantIndex] || variants[0];
  const variantExShowroom = currentVariant.price;

  const rtoTax = Math.round(variantExShowroom * 0.105);
  const showroomInsurance = Math.round(variantExShowroom * 0.042);
  const syndicateFleetInsurance = Math.round(showroomInsurance * 0.62);
  const insuranceUsed = selfInsureSavings ? syndicateFleetInsurance : showroomInsurance;
  const insuranceSavingsAmount = showroomInsurance - syndicateFleetInsurance;

  const standardLogisticsFee = 18500;
  const tcsTax = Math.round(variantExShowroom * 0.01);
  const fastagAndReg = 3200;

  const currentDiscountAmount = car.currentDiscount;
  const totalNetSavings =
    currentDiscountAmount + (selfInsureSavings ? insuranceSavingsAmount : 0) + standardLogisticsFee;

  const soloOnRoadPrice =
    variantExShowroom + rtoTax + showroomInsurance + standardLogisticsFee + tcsTax + fastagAndReg;

  const syndicateOnRoadPrice = soloOnRoadPrice - totalNetSavings;

  const handleSpotLockedSuccess = () => {
    incrementBuyers(car.id);
    setHasUserLockedSpot(true);
  };

  const quorumPercentage = Math.min(
    100,
    Math.round((car.currentBuyers / car.targetBuyers) * 100)
  );

  return (
    <div className="min-h-screen bg-canvas text-ink-primary font-sans">
      <Navbar
        onOpenMemberAccess={() => setIsMemberAccessOpen(true)}
        activeCity={selectedCity}
        onSelectCity={(city) => setSelectedCity(city)}
      />

      <div className="container-editorial pt-28 pb-36">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-line mb-10">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-[15px] text-ink-secondary hover:text-ink-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to showroom</span>
          </Link>

          <span className="text-[14px] text-ink-secondary tabular-nums">
            Sealed bidding active · Closes {car.closingDate}
          </span>
        </div>

        {/* Split-Screen Configurator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT: Sticky Studio Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div className="card-editorial overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-line flex items-baseline justify-between gap-4">
                <div>
                  <p className="eyebrow">{car.make}</p>
                  <h1 className="font-serif text-[36px] sm:text-[44px] leading-[1.08] tracking-display text-ink-primary mt-1">
                    {car.model}
                  </h1>
                </div>
                <span className="text-[14px] text-ink-secondary shrink-0">
                  {car.segment}
                </span>
              </div>

              {/* Car Photography */}
              <div className="relative w-full aspect-[16/10] bg-surface-subtle border-b border-line">
                <Image
                  src={car.imageUrl}
                  alt={`${car.make} ${car.model}`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 600px"
                />
              </div>

              {/* Variant & Fuel Selectors */}
              <div className="p-6 space-y-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="text-ink-secondary">Variant</span>
                    <span className="font-medium text-ink-primary">{currentVariant.name}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {variants.map((variant, idx) => {
                      const isSelected = selectedVariantIndex === idx;
                      return (
                        <button
                          key={variant.name}
                          type="button"
                          onClick={() => setSelectedVariantIndex(idx)}
                          className={`p-3 rounded-input border text-left transition-colors ${
                            isSelected
                              ? "bg-accent-tint border-accent text-ink-primary"
                              : "bg-canvas border-line text-ink-secondary hover:bg-surface-subtle"
                          }`}
                        >
                          <div className="text-[13px] font-medium text-ink-primary truncate">
                            {variant.name}
                          </div>
                          <div className="text-[13px] text-accent mt-0.5 tabular-nums">
                            {formatINR(variant.price)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-line space-y-2.5">
                  <div className="text-[14px] text-ink-secondary">Powertrain</div>
                  <div className="flex flex-wrap items-center gap-2">
                    {car.availableFuels.map((fuel) => (
                      <button
                        key={fuel}
                        type="button"
                        onClick={() => setSelectedFuel(fuel)}
                        className={`h-10 px-4 rounded-full text-[14px] font-medium border transition-colors ${
                          selectedFuel === fuel
                            ? "bg-accent text-accent-foreground border-accent"
                            : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle"
                        }`}
                      >
                        {fuel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Syndicate Telemetry Card */}
            <div className="card-editorial p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="eyebrow">Syndicate Telemetry</p>
                <span className="text-[13px] text-ink-muted">
                  {car.cityHubTelemetry.cityHubName}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-[13px] text-ink-muted">Active in city</div>
                  <div className="text-[20px] font-semibold text-ink-primary tabular-nums mt-0.5">
                    {car.cityHubTelemetry.activeMembersInCity}
                  </div>
                </div>

                <div>
                  <div className="text-[13px] text-ink-muted">Next milestone</div>
                  <div className="text-[20px] font-semibold text-accent tabular-nums mt-0.5">
                    {formatINR(car.cityHubTelemetry.nextMilestoneDiscount)}
                  </div>
                </div>

                <div>
                  <div className="text-[13px] text-ink-muted">Deal lock</div>
                  <div className="text-[20px] font-semibold text-ink-primary tabular-nums mt-0.5">
                    {String(timeLeft.days).padStart(2, "0")}d :{" "}
                    {String(timeLeft.hours).padStart(2, "0")}h :{" "}
                    {String(timeLeft.minutes).padStart(2, "0")}m
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-line">
                <div className="flex justify-between text-[14px] tabular-nums">
                  <span className="text-ink-secondary">
                    Cohort quorum:{" "}
                    <span className="font-medium text-ink-primary">
                      {car.currentBuyers} / {car.targetBuyers} buyers
                    </span>
                  </span>
                  <span className="font-medium text-accent">{quorumPercentage}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface-subtle overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-500"
                    style={{ width: `${quorumPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Scrollable Deal & Savings Engine */}
          <div className="lg:col-span-6 space-y-8">
            {/* 1. Dynamic Volume Tier Stepper */}
            <section className="card-editorial p-6 sm:p-8 space-y-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="eyebrow">Volume Tier Stepper</p>
                  <h2 className="font-serif text-[28px] md:text-[32px] leading-[1.15] text-ink-primary mt-1">
                    Price drops as buyers join
                  </h2>
                </div>
                <span className="text-[14px] font-medium text-savings shrink-0">
                  Tier 2 active
                </span>
              </div>

              <div className="space-y-3">
                {/* Tier 1 */}
                <div className="p-4 rounded-input bg-canvas border border-line flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-savings-tint text-savings flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-[15px] font-medium text-ink-primary">
                        Tier 1 · 5 buyers reached
                      </div>
                      <div className="text-[14px] text-ink-secondary tabular-nums">
                        ₹25,000 cash discount
                      </div>
                    </div>
                  </div>
                  <span className="text-[13px] font-medium text-savings">Unlocked</span>
                </div>

                {/* Tier 2 */}
                <div className="p-4 rounded-input bg-accent-tint border border-accent flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-[13px] font-semibold shrink-0 tabular-nums">
                      2
                    </span>
                    <div>
                      <div className="text-[15px] font-semibold text-ink-primary">
                        Tier 2 · 15 buyers (Active)
                      </div>
                      <div className="text-[14px] text-accent tabular-nums">
                        {formatINR(car.currentDiscount)} cash discount + official accessories kit
                      </div>
                    </div>
                  </div>
                  <span className="text-[16px] font-semibold text-accent tabular-nums shrink-0">
                    {formatINR(car.currentDiscount)}
                  </span>
                </div>

                {/* Tier 3 */}
                <div className="p-4 rounded-input bg-canvas border border-line flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-surface-subtle text-ink-muted flex items-center justify-center shrink-0">
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <div className="text-[15px] font-medium text-ink-primary tabular-nums">
                        Tier 3 · 25 buyers ({Math.max(1, car.targetBuyers - car.currentBuyers)} spots left)
                      </div>
                      <div className="text-[14px] text-ink-secondary tabular-nums">
                        {formatINR(car.targetDiscount)} cash discount + corporate bonus
                      </div>
                    </div>
                  </div>
                  <span className="text-[14px] font-medium text-ink-secondary tabular-nums shrink-0">
                    {formatINR(car.targetDiscount)}
                  </span>
                </div>
              </div>

              <p className="text-[14px] leading-[1.6] text-ink-muted">
                When the cohort reaches {car.targetBuyers} buyers before closing, every member retroactively receives the Tier 3 {formatINR(car.targetDiscount)} reduction on their dealership invoice.
              </p>
            </section>

            {/* 2. Transparent On-Road Price Comparator */}
            <section className="card-editorial p-6 sm:p-8 space-y-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <p className="eyebrow">Price Comparator</p>
                  <h2 className="font-serif text-[28px] md:text-[32px] leading-[1.15] text-ink-primary mt-1">
                    Solo quote vs. Syndicate price
                  </h2>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[13px] text-ink-muted">Net savings</div>
                  <div className="text-[20px] font-semibold text-accent tabular-nums">
                    {formatINR(totalNetSavings)}
                  </div>
                </div>
              </div>

              {/* Self-Insure Toggle */}
              <div className="p-4 rounded-input bg-canvas border border-line flex items-center justify-between gap-4">
                <div>
                  <div className="text-[15px] font-medium text-ink-primary tabular-nums">
                    Group insurance subvention (save {formatINR(insuranceSavingsAmount)})
                  </div>
                  <div className="text-[14px] text-ink-secondary">
                    Replaces showroom insurance markup with institutional 0-Dep fleet coverage.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelfInsureSavings(!selfInsureSavings)}
                  className={`w-12 h-7 rounded-full transition-colors relative flex items-center px-1 shrink-0 ${
                    selfInsureSavings ? "bg-accent" : "bg-line"
                  }`}
                  aria-label="Toggle syndicate insurance"
                >
                  <span
                    className={`w-5 h-5 rounded-full bg-surface transition-transform ${
                      selfInsureSavings ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {/* Breakdown Table */}
              <div className="space-y-3 text-[15px] tabular-nums">
                <div className="grid grid-cols-12 pb-3 border-b border-line text-[13px] text-ink-muted">
                  <div className="col-span-6">Component</div>
                  <div className="col-span-3 text-right">Solo quote</div>
                  <div className="col-span-3 text-right text-accent font-medium">Syndicate</div>
                </div>

                <div className="grid grid-cols-12 py-2 border-b border-line">
                  <div className="col-span-6 text-ink-secondary">Ex-showroom price</div>
                  <div className="col-span-3 text-right text-ink-muted line-through">
                    {formatINR(variantExShowroom)}
                  </div>
                  <div className="col-span-3 text-right font-medium text-ink-primary">
                    {formatINR(variantExShowroom - currentDiscountAmount)}
                  </div>
                </div>

                <div className="grid grid-cols-12 py-2 border-b border-line">
                  <div className="col-span-6 text-ink-secondary">RTO &amp; road tax</div>
                  <div className="col-span-3 text-right text-ink-muted">{formatINR(rtoTax)}</div>
                  <div className="col-span-3 text-right font-medium text-ink-primary">
                    {formatINR(rtoTax)}
                  </div>
                </div>

                <div className="grid grid-cols-12 py-2 border-b border-line">
                  <div className="col-span-6 text-ink-secondary">
                    Zero-Dep insurance
                    {selfInsureSavings && (
                      <span className="block text-[13px] text-savings">
                        Fleet rate applied
                      </span>
                    )}
                  </div>
                  <div className="col-span-3 text-right text-ink-muted line-through">
                    {formatINR(showroomInsurance)}
                  </div>
                  <div className="col-span-3 text-right font-medium text-savings">
                    {formatINR(insuranceUsed)}
                  </div>
                </div>

                <div className="grid grid-cols-12 py-2 border-b border-line">
                  <div className="col-span-6 text-ink-secondary">Dealer handling &amp; depot fee</div>
                  <div className="col-span-3 text-right text-ink-muted line-through">
                    {formatINR(standardLogisticsFee)}
                  </div>
                  <div className="col-span-3 text-right font-medium text-savings">
                    ₹0
                  </div>
                </div>

                <div className="grid grid-cols-12 py-2 border-b border-line">
                  <div className="col-span-6 text-ink-secondary">TCS (1%) &amp; Fastag</div>
                  <div className="col-span-3 text-right text-ink-muted">
                    {formatINR(tcsTax + fastagAndReg)}
                  </div>
                  <div className="col-span-3 text-right font-medium text-ink-primary">
                    {formatINR(tcsTax + fastagAndReg)}
                  </div>
                </div>

                <div className="grid grid-cols-12 pt-3 items-baseline">
                  <div className="col-span-6 font-semibold text-ink-primary text-[16px]">
                    Estimated on-road total
                  </div>
                  <div className="col-span-3 text-right text-ink-muted text-[14px] line-through">
                    {formatINR(soloOnRoadPrice)}
                  </div>
                  <div className="col-span-3 text-right text-[20px] font-semibold text-ink-primary">
                    {formatINR(syndicateOnRoadPrice)}
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-input bg-surface-subtle border border-line flex items-center justify-between gap-4">
                <div>
                  <div className="text-[14px] font-medium text-ink-primary">
                    Net on-road savings
                  </div>
                  <div className="text-[13px] text-ink-secondary">
                    Applied directly on your authorized dealer invoice
                  </div>
                </div>
                <div className="text-[24px] font-semibold text-accent tabular-nums shrink-0">
                  {formatINR(totalNetSavings)}
                </div>
              </div>
            </section>

            {/* 3. Verified Dealer Bids */}
            <section className="card-editorial p-6 sm:p-8 space-y-5">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="eyebrow">Live Dealer Bids</p>
                  <h2 className="font-serif text-[28px] leading-[1.15] text-ink-primary mt-1">
                    Submitted dealership tenders
                  </h2>
                </div>
                <span className="text-[13px] text-savings font-medium">
                  Verified principals
                </span>
              </div>

              <div className="space-y-3">
                {car.dealerBids.map((bid, bIdx) => (
                  <div
                    key={bIdx}
                    className="p-5 rounded-input bg-canvas border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-[15px] font-medium text-ink-primary">
                        {bid.dealerName}
                      </div>
                      <div className="text-[14px] text-ink-secondary">
                        {bid.authorizedBrand} · {bid.deliveryLeadWeeks} delivery · {bid.rating} rating
                      </div>
                      {bid.includedExtra && (
                        <div className="text-[13px] text-accent">{bid.includedExtra}</div>
                      )}
                    </div>

                    <div className="sm:text-right shrink-0">
                      <div className="text-[18px] font-semibold text-accent tabular-nums">
                        -{formatINR(bid.bidDiscount)}
                      </div>
                      <div className="text-[13px] text-ink-muted">{bid.bidTimestamp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md border-t border-line py-4">
        <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-start">
            <div>
              <div className="text-[13px] text-ink-muted">Estimated on-road</div>
              <div className="text-[22px] font-semibold text-ink-primary tabular-nums flex items-baseline gap-2.5">
                <span>{formatINR(syndicateOnRoadPrice)}</span>
                <span className="text-[14px] text-ink-muted line-through font-normal hidden sm:inline">
                  {formatINR(soloOnRoadPrice)}
                </span>
              </div>
            </div>

            <div className="hidden md:block pl-8 border-l border-line">
              <div className="text-[13px] text-ink-muted">Total savings</div>
              <div className="text-[16px] font-semibold text-savings tabular-nums">
                -{formatINR(totalNetSavings)}
              </div>
            </div>

            <div className="hidden lg:block pl-8 border-l border-line">
              <div className="text-[13px] text-ink-muted">Cohort quorum</div>
              <div className="text-[16px] font-medium text-ink-primary tabular-nums">
                {car.currentBuyers} / {car.targetBuyers} buyers
              </div>
            </div>
          </div>

          <div className="w-full sm:w-auto">
            {hasUserLockedSpot ? (
              <div className="h-12 px-6 rounded-full bg-savings-tint border border-savings text-savings text-[15px] font-medium flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Allocation reserved</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="btn-primary w-full sm:w-auto px-8"
              >
                Lock Spot (₹999 Refundable Token)
              </button>
            )}
          </div>
        </div>
      </div>

      <UpiCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        car={car}
        selectedVariant={currentVariant}
        selectedFuel={selectedFuel}
        selectedCity={selectedCity}
        effectiveOnRoadPrice={syndicateOnRoadPrice}
        totalSavings={totalNetSavings}
        onSuccess={handleSpotLockedSuccess}
      />

      <MemberAccessModal
        isOpen={isMemberAccessOpen}
        onClose={() => setIsMemberAccessOpen(false)}
      />

      <div className="pt-12">
        <Footer />
      </div>
    </div>
  );
}
