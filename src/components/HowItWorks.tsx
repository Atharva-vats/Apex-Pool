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
            <p className="eyebrow">Acquisition Protocol</p>
            <h2 className="font-serif text-[36px] md:text-[44px] leading-[1.12] tracking-display text-ink-primary">
              How collective buying works
            </h2>
            <p className="text-[16px] leading-[1.6] text-ink-secondary max-w-xl">
              Dealers grant steep concessions to institutional fleets because of guaranteed batch volume. We organize individual buyers into structured cohorts to command the same terms.
            </p>
          </div>

          <div className="text-[14px] text-ink-secondary hidden md:block">
            Zero brokerage · Direct authorized billing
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
            <p className="eyebrow">The math of leverage</p>
            <h3 className="font-serif text-[28px] md:text-[32px] leading-[1.15] text-ink-primary">
              Solo showroom buyer vs. Apex Syndicate
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Retail sales floors are structured to protect margins on single-unit inquiries. When dealer principals bid on a 20-car verified block, fleet economics take over.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-input bg-canvas border border-line space-y-3">
              <div className="text-[15px] font-semibold text-ink-primary">
                Solo showroom buyer
              </div>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-ink-secondary tabular-nums">
                <li>₹10,000 – ₹25,000 max discount after negotiation</li>
                <li>Standard dealership insurance markups</li>
                <li>₹15,000 – ₹25,000 handling & logistics charges</li>
                <li>4 to 8 weeks standard delivery queue</li>
              </ul>
            </div>

            <div className="p-6 rounded-input bg-surface-subtle border border-accent space-y-3">
              <div className="text-[15px] font-semibold text-accent">
                Apex Syndicate member
              </div>
              <ul className="space-y-2 text-[15px] leading-[1.6] text-ink-primary tabular-nums">
                <li>₹68,000 – ₹1,35,000+ off via sealed bidding</li>
                <li>Institutional zero-dep insurance rates</li>
                <li>100% handling and depot fees waived</li>
                <li>Priority factory-batch delivery allocation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
