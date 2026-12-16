"use client";

import React, { useState } from "react";
import { CAR_POOLS } from "../data/pools";
import { formatINR } from "../lib/utils";
import { ArrowRight, Check } from "lucide-react";

export const SyndicateCalculator: React.FC<{
  onSelectCarToJoin: (carId: string) => void;
}> = ({ onSelectCarToJoin }) => {
  const [selectedCarId, setSelectedCarId] = useState(CAR_POOLS[1].id);
  const [cohortSize, setCohortSize] = useState(22);

  const currentCar =
    CAR_POOLS.find((c) => c.id === selectedCarId) || CAR_POOLS[0];

  const scaleMultiplier = Math.min(1.2, 0.4 + (cohortSize / 25) * 0.65);
  const calculatedExShowroomDiscount = Math.round(
    currentCar.targetDiscount * scaleMultiplier
  );

  const insuranceSavings = Math.round(currentCar.basePrice * 0.016);
  const handlingWaiver = 18000;
  const totalFleetSavings =
    calculatedExShowroomDiscount + insuranceSavings + handlingWaiver;

  return (
    <section
      id="calculator"
      className="w-full section-editorial bg-surface-subtle border-b border-line"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="eyebrow">Savings Simulator</p>
          <h2 className="font-serif text-[36px] md:text-[44px] leading-[1.12] tracking-display text-ink-primary">
            Calculate your syndicate margin cut
          </h2>
          <p className="text-[16px] leading-[1.6] text-ink-secondary">
            Adjust cohort size to model how authorized OEM dealerships deepen fleet rebates as buyer volume scales.
          </p>
        </div>

        {/* Calculator Surface */}
        <div className="card-editorial p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Model Selection */}
            <div className="space-y-3">
              <label className="block text-[15px] font-medium text-ink-primary">
                1. Select vehicle model
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CAR_POOLS.slice(0, 4).map((car) => {
                  const isSelected = selectedCarId === car.id;
                  return (
                    <button
                      key={car.id}
                      type="button"
                      onClick={() => setSelectedCarId(car.id)}
                      className={`p-4 rounded-input border text-left transition-colors ${
                        isSelected
                          ? "bg-accent-tint border-accent text-ink-primary"
                          : "bg-canvas border-line text-ink-secondary hover:bg-surface-subtle"
                      }`}
                    >
                      <div className="text-[12px] text-ink-muted">{car.make}</div>
                      <div className="text-[15px] font-medium text-ink-primary mt-0.5 truncate">
                        {car.model}
                      </div>
                      <div className="text-[13px] font-medium text-accent mt-1 tabular-nums">
                        Up to {formatINR(car.targetDiscount)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cohort Slider */}
            <div className="p-6 rounded-input bg-canvas border border-line space-y-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="cohort-slider"
                  className="text-[15px] font-medium text-ink-primary"
                >
                  2. Aggregate cohort size
                </label>
                <span className="text-[18px] font-semibold text-accent tabular-nums">
                  {cohortSize} buyers
                </span>
              </div>

              <input
                id="cohort-slider"
                type="range"
                min="5"
                max="30"
                step="1"
                value={cohortSize}
                onChange={(e) => setCohortSize(Number(e.target.value))}
                className="w-full h-1.5 rounded-full bg-line appearance-none cursor-pointer accent-[#0F3D2E]"
              />

              <div className="flex justify-between text-[13px] text-ink-muted tabular-nums">
                <span>5 buyers (Tier 1)</span>
                <span>15 buyers (Tier 2)</span>
                <span>25+ buyers (Tier 3)</span>
              </div>
            </div>

            {/* Included Institutional Perks */}
            <div className="space-y-3">
              <div className="text-[15px] font-medium text-ink-primary tabular-nums">
                Included institutional terms at {cohortSize} buyers
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[15px] text-ink-secondary">
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-savings shrink-0" />
                  <span>Dealer handling charges waived</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-savings shrink-0" />
                  <span>Group insurance fleet subvention</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-savings shrink-0" />
                  <span>Priority factory allocation dispatch</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-savings shrink-0" />
                  <span>Independent pre-delivery inspection</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-card bg-canvas border border-line space-y-6">
            <div>
              <div className="text-[13px] text-ink-muted">Estimated advantage</div>
              <h3 className="font-serif text-[28px] leading-[1.15] text-ink-primary mt-1">
                {currentCar.make} {currentCar.model}
              </h3>
              <div className="text-[14px] text-ink-secondary mt-0.5">
                {currentCar.variant}
              </div>
            </div>

            <div className="p-5 rounded-input bg-surface border border-line space-y-1">
              <div className="text-[13px] text-ink-muted">Total cash advantage</div>
              <div className="text-[36px] leading-[1.1] font-semibold text-accent tabular-nums">
                {formatINR(totalFleetSavings)}
              </div>
              <div className="text-[13px] text-savings">
                Direct reduction on final showroom quote
              </div>
            </div>

            <div className="space-y-3 text-[15px] border-t border-b border-line py-4 tabular-nums">
              <div className="flex justify-between">
                <span className="text-ink-secondary">Ex-showroom rebate</span>
                <span className="text-ink-primary font-medium">
                  -{formatINR(calculatedExShowroomDiscount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Group insurance cut</span>
                <span className="text-ink-primary font-medium">
                  -{formatINR(insuranceSavings)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Handling fee waived</span>
                <span className="text-ink-primary font-medium">
                  -{formatINR(handlingWaiver)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectCarToJoin(currentCar.id)}
              className="btn-primary w-full"
            >
              <span>Lock this discount</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
