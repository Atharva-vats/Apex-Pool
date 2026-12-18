"use client";

import React from "react";
import { HOW_IT_WORKS_STEPS } from "../data/pools";

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="w-full section-editorial bg-canvas border-b border-line"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <p className="eyebrow">How it works</p>
            <h2 className="font-serif text-[36px] md:text-[44px] leading-[1.12] tracking-display text-ink-primary">
              Simple, transparent group buying
            </h2>
            <p className="text-[16px] leading-[1.6] text-ink-secondary max-w-xl">
              Dealers regularly give big discounts when selling 20 cars at once. We bring individual buyers together so everyone enjoys those same savings.
            </p>
          </div>

          <div className="text-[14px] text-ink-secondary hidden md:block">
            Zero fees for buyers · Direct showroom billing
          </div>
        </div>

        {/* 4-Phase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="card-editorial p-6 sm:p-8 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <span className="font-serif text-[36px] leading-none text-ink-primary tabular-nums">
                    {item.step}
                  </span>
                  <span className="text-[13px] text-ink-muted">{item.badge}</span>
                </div>

                <div className="space-y-2">
                  <div className="text-[13px] font-medium text-accent">
                    {item.phase}
                  </div>
                  <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-line text-[14px] text-ink-primary font-medium tabular-nums">
                {item.metric}
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Block */}
        <div className="mt-12 card-editorial p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="eyebrow">Why buy together</p>
            <h3 className="font-serif text-[28px] md:text-[32px] leading-[1.15] text-ink-primary">
              Buying alone vs. Buying with a group
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Negotiating alone at a showroom rarely gets you more than a small discount. When dealers compete for a 20-car group order, you get wholesale savings without the haggling.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-input bg-canvas border border-line space-y-3">
              <div className="text-[15px] font-semibold text-ink-primary">
                Buying alone
              </div>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-ink-secondary tabular-nums">
                <li>₹10,000 – ₹25,000 typical discount after hard negotiation</li>
                <li>High dealership insurance quotes</li>
                <li>₹15,000 – ₹25,000 handling &amp; logistics charges</li>
                <li>4 to 8 weeks standard waiting period</li>
              </ul>
            </div>

            <div className="p-6 rounded-input bg-surface-subtle border border-accent space-y-3">
              <div className="text-[15px] font-semibold text-accent">
                Buying with Apex Pool
              </div>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-ink-primary tabular-nums">
                <li>₹68,000 – ₹1,35,000+ off as dealers compete</li>
                <li>Fair zero-depreciation insurance pricing</li>
                <li>100% handling and logistics charges waived</li>
                <li>Priority delivery straight from new batches</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
