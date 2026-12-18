"use client";

import React from "react";
import Link from "next/link";
import { DEALER_NETWORK_METRICS } from "../data/pools";
import { ArrowRight, Building2, ShieldCheck, BadgeCheck } from "lucide-react";

export const DealerDesk: React.FC = () => {
  return (
    <section
      id="dealer-desk"
      className="section-dark w-full section-editorial border-b border-line"
    >
      <div className="container-editorial">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="eyebrow">Trusted dealer network</p>
            <h2 className="font-serif text-[36px] md:text-[44px] leading-[1.12] tracking-display text-ink-primary">
              Only authorized city showrooms
            </h2>
            <p className="text-[16px] leading-[1.6] text-ink-secondary">
              We partner directly with official brand dealerships across Delhi NCR, Gurugram, Mumbai, and Bengaluru.
            </p>
          </div>

          <Link
            href="/dealer"
            className="btn-secondary shrink-0 border-line text-ink-primary hover:bg-surface-subtle"
          >
            <span>For dealers</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Total buyer savings</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.totalSavingsINR}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              Saved across all cities
            </div>
          </div>

          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Authorized dealers</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.authorizedPartners}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              NCR, Mumbai, Bengaluru
            </div>
          </div>

          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Cars delivered</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.deliveriesCompleted}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              Direct showroom handovers
            </div>
          </div>

          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Average saving per car</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-savings tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.avgSavingsPerCar}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              Plus free accessory packs
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-card bg-surface border border-line space-y-4">
            <Building2 className="w-5 h-5 text-ink-primary" />
            <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
              Why dealers offer lower prices
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Showrooms earn manufacturer bonuses when they hit monthly sales targets. Selling 20 cars to one group helps them hit targets fast, so they pass the savings to you.
            </p>
          </div>

          <div className="p-8 rounded-card bg-surface border border-line space-y-4">
            <ShieldCheck className="w-5 h-5 text-ink-primary" />
            <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
              Direct showroom billing
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Your GST invoice, RC registration, and car loan are processed directly in your name by the official dealership—never through a middleman.
            </p>
          </div>

          <div className="p-8 rounded-card bg-surface border border-line space-y-4">
            <BadgeCheck className="w-5 h-5 text-ink-primary" />
            <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
              Full brand warranty
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Every car comes with the standard manufacturer warranty and full nationwide service support at any authorized service center in India.
            </p>
          </div>
        </div>

        {/* Territory Bar */}
        <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4 text-[14px] text-ink-secondary">
          <span className="font-medium text-ink-primary">Active cities</span>
          <div className="flex flex-wrap items-center gap-6">
            <span>Delhi (Okhla &amp; Naraina)</span>
            <span>Gurugram (Golf Course Rd)</span>
            <span>Mumbai (Bandra &amp; Andheri)</span>
            <span>Bengaluru (ORR &amp; Koramangala)</span>
          </div>
        </div>
      </div>
    </section>
  );
};
