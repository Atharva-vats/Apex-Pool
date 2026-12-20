"use client";

import React, { useEffect, useRef, useState } from "react";
import { HOW_IT_WORKS_STEPS } from "../data/pools";

function useScrollReveal(threshold = 0.18) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

interface TreeStepItemProps {
  item: (typeof HOW_IT_WORKS_STEPS)[number];
  index: number;
}

const TreeStepItem: React.FC<TreeStepItemProps> = ({ item, index }) => {
  const { ref, isVisible } = useScrollReveal(0.2);
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 md:grid-cols-2 items-center"
    >
      {/* Center Tree Node */}
      <div
        className={`absolute left-4 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center w-9 h-9 rounded-full border-2 transition-all duration-700 ease-out ${
          isVisible
            ? "bg-accent border-accent text-white scale-100 opacity-100 shadow-sm"
            : "bg-canvas border-line text-ink-muted scale-75 opacity-0"
        }`}
        style={{ transitionDelay: `${index * 80}ms` }}
      >
        <span className="font-serif text-[14px] font-medium tabular-nums">
          {item.step}
        </span>
      </div>

      {/* Horizontal Branch Connector (Desktop) */}
      <div
        className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-[1.5px] bg-accent/40 transition-all duration-700 ease-out ${
          isEven ? "right-1/2 w-10 origin-right" : "left-1/2 w-10 origin-left"
        } ${isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"}`}
        style={{ transitionDelay: `${index * 80 + 150}ms` }}
      />

      {/* Horizontal Branch Connector (Mobile) */}
      <div
        className={`md:hidden absolute top-1/2 -translate-y-1/2 left-4 w-8 h-[1.5px] bg-accent/40 origin-left transition-all duration-500 ease-out ${
          isVisible ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        }`}
      />

      {/* Step Card */}
      <div
        className={`pl-12 md:pl-0 ${
          isEven
            ? "md:col-start-1 md:pr-10"
            : "md:col-start-2 md:pl-10"
        }`}
      >
        <div
          className={`card-editorial p-6 sm:p-8 flex flex-col justify-between space-y-5 transition-all duration-700 ease-out will-change-transform ${
            isVisible
              ? "opacity-100 translate-y-0 md:translate-x-0"
              : `opacity-0 translate-y-6 ${
                  isEven ? "md:-translate-x-6" : "md:translate-x-6"
                }`
          }`}
          style={{ transitionDelay: `${index * 80 + 100}ms` }}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <span className="text-[13px] font-medium text-accent">
                {item.phase}
              </span>
              <span className="text-[13px] text-ink-muted">{item.badge}</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
                {item.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-ink-secondary">
                {item.description}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-line text-[14px] text-ink-primary font-medium tabular-nums">
            {item.metric}
          </div>
        </div>
      </div>
    </div>
  );
};

export const HowItWorks: React.FC = () => {
  const { ref: treeRef, isVisible: isTreeVisible } = useScrollReveal(0.05);
  const { ref: compareRef, isVisible: isCompareVisible } = useScrollReveal(0.15);

  return (
    <section
      id="how-it-works"
      className="w-full section-editorial bg-canvas border-b border-line"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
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

        {/* Steps Tree */}
        <div ref={treeRef} className="relative py-4">
          {/* Background Static Track */}
          <div className="absolute top-0 bottom-0 left-4 md:left-1/2 -translate-x-1/2 w-[2px] bg-line" />

          {/* Animated Growing Spine */}
          <div
            className={`absolute top-0 left-4 md:left-1/2 -translate-x-1/2 w-[2px] bg-accent/60 transition-all duration-[1400ms] ease-out ${
              isTreeVisible ? "h-full" : "h-0"
            }`}
          />

          <div className="space-y-10 md:space-y-12">
            {HOW_IT_WORKS_STEPS.map((item, index) => (
              <TreeStepItem key={item.step} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Comparison Block */}
        <div
          ref={compareRef}
          className={`mt-16 card-editorial p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start transition-all duration-700 ease-out ${
            isCompareVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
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
