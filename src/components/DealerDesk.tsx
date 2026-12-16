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
            <p className="eyebrow">Authorized Principal Network</p>
            <h2 className="font-serif text-[36px] md:text-[44px] leading-[1.12] tracking-display text-ink-primary">
              The dealer tender desk
            </h2>
            <p className="text-[16px] leading-[1.6] text-ink-secondary">
              We work exclusively with Tier-1 authorized dealership principals and OEM fleet directors across Delhi NCR, Gurugram, Mumbai, and Bengaluru.
            </p>
          </div>

          <Link
            href="/dealer"
            className="btn-secondary shrink-0 border-line text-ink-primary hover:bg-surface-subtle"
          >
            <span>Open Dealer Terminal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Total syndicate volume</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.totalSavingsINR}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              Net savings secured
            </div>
          </div>

          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Authorized dealerships</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.authorizedPartners}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              NCR, Mumbai, Bengaluru
            </div>
          </div>

          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Vehicles delivered</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.deliveriesCompleted}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              Direct OEM handovers
            </div>
          </div>

          <div className="p-6 rounded-card bg-surface border border-line">
            <div className="text-[13px] text-ink-muted">Average savings per car</div>
            <div className="text-[28px] sm:text-[32px] font-semibold text-savings tabular-nums mt-2">
              {DEALER_NETWORK_METRICS.avgSavingsPerCar}
            </div>
            <div className="text-[14px] text-ink-secondary mt-1">
              Excludes accessory kits
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-card bg-surface border border-line space-y-4">
            <Building2 className="w-5 h-5 text-ink-primary" />
            <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
              Monthly quota liquidity
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Dealerships meet OEM monthly volume thresholds to unlock manufacturer slab bonuses. Winning a 20-unit cohort delivers immediate certainty.
            </p>
          </div>

          <div className="p-8 rounded-card bg-surface border border-line space-y-4">
            <ShieldCheck className="w-5 h-5 text-ink-primary" />
            <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
              Direct showroom invoicing
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Every GST invoice, registration certificate, and warranty record is issued directly in the buyer&apos;s legal name by the authorized showroom.
            </p>
          </div>

          <div className="p-8 rounded-card bg-surface border border-line space-y-4">
            <BadgeCheck className="w-5 h-5 text-ink-primary" />
            <h3 className="font-serif text-[24px] leading-[1.15] text-ink-primary">
              Full OEM warranty
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary">
              Every vehicle retains full standard manufacturer warranty and nationwide authorized service coverage across India.
            </p>
          </div>
        </div>

        {/* Territory Bar */}
        <div className="mt-10 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4 text-[14px] text-ink-secondary">
          <span className="font-medium text-ink-primary">Authorized Metro Hubs</span>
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
