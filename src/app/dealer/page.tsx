"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PlaceBidDrawer } from "@/components/PlaceBidDrawer";
import { MemberAccessModal } from "@/components/MemberAccessModal";
import { useSyndicateStore } from "@/context/SyndicateStore";
import { CITIES } from "@/data/pools";
import { CarPool, DealerBid } from "@/types";
import { formatINR } from "@/lib/utils";
import { ArrowRight, Search } from "lucide-react";

export default function DealerTerminalPage() {
  const { pools, addDealerBid } = useSyndicateStore();

  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activePoolForBid, setActivePoolForBid] = useState<CarPool | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMemberAccessOpen, setIsMemberAccessOpen] = useState(false);

  const telemetry = useMemo(() => {
    const totalVehicles = pools.reduce((acc, p) => acc + p.currentBuyers, 0);
    const totalPipelineValue = pools.reduce(
      (acc, p) => acc + p.basePrice * p.currentBuyers,
      0
    );
    const activeCohorts = pools.length;
    const avgClosingDays = "3.8 Days";

    return {
      activeCohorts,
      totalVehicles,
      totalPipelineValue,
      avgClosingDays,
    };
  }, [pools]);

  const filteredPools = useMemo(() => {
    return pools.filter((pool) => {
      if (selectedCity !== "all" && pool.activeCity !== selectedCity) {
        return false;
      }
      if (
        searchQuery &&
        !pool.model.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !pool.make.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [pools, selectedCity, searchQuery]);

  const handleOpenBid = (pool: CarPool) => {
    setActivePoolForBid(pool);
    setIsDrawerOpen(true);
  };

  const handleBidSubmitted = (poolId: string, bid: DealerBid) => {
    addDealerBid(poolId, bid);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink-primary font-sans">
      <Navbar
        onOpenMemberAccess={() => setIsMemberAccessOpen(true)}
        activeCity={selectedCity === "all" ? "delhi-ncr" : selectedCity}
        onSelectCity={(city) => setSelectedCity(city)}
      />

      {/* Contrast Executive Telemetry Header (#0E0E0E) */}
      <section className="section-dark pt-32 pb-[72px] md:pt-40 md:pb-[96px] border-b border-line">
        <div className="container-editorial">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="eyebrow">B2B Institutional Tender Desk</p>
            <h1 className="font-serif text-[40px] sm:text-[52px] md:text-[64px] leading-[1.05] tracking-display text-ink-primary">
              Dealer bidding terminal
            </h1>
            <p className="text-[16px] leading-[1.6] text-ink-secondary">
              Submit sealed fleet bids on verified, token-holding buyer cohorts across India with direct dealership-to-consumer billing.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-card bg-surface border border-line">
              <div className="text-[13px] text-ink-muted">Active buyer groups</div>
              <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
                {telemetry.activeCohorts} cohorts
              </div>
              <div className="text-[14px] text-ink-secondary mt-1">
                Delhi NCR, Mumbai, Bengaluru
              </div>
            </div>

            <div className="p-6 rounded-card bg-surface border border-line">
              <div className="text-[13px] text-ink-muted">Ready to invoice</div>
              <div className="text-[28px] sm:text-[32px] font-semibold text-savings tabular-nums mt-2">
                {telemetry.totalVehicles} vehicles
              </div>
              <div className="text-[14px] text-ink-secondary mt-1">
                Token-verified buyers
              </div>
            </div>

            <div className="p-6 rounded-card bg-surface border border-line">
              <div className="text-[13px] text-ink-muted">Gross pipeline</div>
              <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
                {formatINR(telemetry.totalPipelineValue, true)}
              </div>
              <div className="text-[14px] text-ink-secondary mt-1">
                Immediate quota volume
              </div>
            </div>

            <div className="p-6 rounded-card bg-surface border border-line">
              <div className="text-[13px] text-ink-muted">Average closing</div>
              <div className="text-[28px] sm:text-[32px] font-semibold text-ink-primary tabular-nums mt-2">
                {telemetry.avgClosingDays}
              </div>
              <div className="text-[14px] text-ink-secondary mt-1">
                Quorum to allocation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Buyer Pools List */}
      <main className="section-editorial">
        <div className="container-editorial space-y-8">
          {/* Filter & Search Bar */}
          <div className="card-editorial p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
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

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-ink-muted absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search model or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-editorial pl-10"
              />
            </div>
          </div>

          {/* List Header */}
          <div className="flex items-center justify-between text-[14px] text-ink-secondary">
            <span>Open buyer cohorts ({filteredPools.length})</span>
            <span>Direct dealership invoicing standard</span>
          </div>

          {/* Cohorts List */}
          <div className="space-y-4">
            {filteredPools.map((pool) => {
              const batchGross = pool.basePrice * pool.currentBuyers;
              const topBid = pool.dealerBids[0];
              const cityLabel =
                CITIES.find((c) => c.id === pool.activeCity)?.name || pool.activeCity;

              return (
                <article
                  key={pool.id}
                  className="card-editorial p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  {/* Vehicle & Hub */}
                  <div className="flex items-center gap-5">
                    <div className="relative w-28 h-20 rounded-input bg-surface-subtle border border-line overflow-hidden shrink-0">
                      <Image
                        src={pool.imageUrl}
                        alt={pool.model}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="text-[13px] text-ink-muted">
                        {cityLabel} · {pool.segment}
                      </div>
                      <h2 className="font-serif text-[26px] leading-[1.12] text-ink-primary">
                        {pool.make} {pool.model}
                      </h2>
                      <div className="text-[14px] text-ink-secondary">
                        {pool.variant} · Closes in {pool.daysRemaining} days
                      </div>
                    </div>
                  </div>

                  {/* Telemetry Metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-line pt-4 lg:pt-0 lg:pl-8">
                    <div>
                      <div className="text-[13px] text-ink-muted">Verified buyers</div>
                      <div className="text-[18px] font-semibold text-savings tabular-nums mt-0.5">
                        {pool.currentBuyers} units
                      </div>
                      <div className="text-[13px] text-ink-secondary">
                        Ready this month
                      </div>
                    </div>

                    <div>
                      <div className="text-[13px] text-ink-muted">Batch value</div>
                      <div className="text-[18px] font-semibold text-ink-primary tabular-nums mt-0.5">
                        {formatINR(batchGross, true)}
                      </div>
                      <div className="text-[13px] text-ink-secondary">Ex-showroom</div>
                    </div>

                    <div className="col-span-2 sm:col-span-1">
                      <div className="text-[13px] text-ink-muted">Highest bid</div>
                      <div className="text-[18px] font-semibold text-accent tabular-nums mt-0.5">
                        -{formatINR(pool.currentDiscount)} / car
                      </div>
                      <div className="text-[13px] text-ink-secondary truncate max-w-[180px]">
                        {topBid ? topBid.dealerName : "Open tender"}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 border-t lg:border-t-0 pt-4 lg:pt-0 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenBid(pool)}
                      className="btn-primary w-full sm:w-auto"
                    >
                      <span>Place Bulk Bid</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <Link
                      href={`/pool/${pool.id}`}
                      className="text-[14px] text-ink-secondary hover:text-ink-primary transition-colors"
                    >
                      Inspect Deal Room
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* SLA Commitments */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-card bg-surface-subtle border border-line space-y-2">
              <div className="text-[15px] font-medium text-ink-primary">
                Direct OEM billing SLA
              </div>
              <p className="text-[14px] leading-[1.6] text-ink-secondary">
                Every vehicle is invoiced directly under the buyer&apos;s legal name with zero third-party aggregator transfers.
              </p>
            </div>

            <div className="p-6 rounded-card bg-surface-subtle border border-line space-y-2">
              <div className="text-[15px] font-medium text-ink-primary">
                Escrow-backed quorum
              </div>
              <p className="text-[14px] leading-[1.6] text-ink-secondary">
                All buyers commit refundable token deposits held in escrow, ensuring qualified conversion.
              </p>
            </div>

            <div className="p-6 rounded-card bg-surface-subtle border border-line space-y-2">
              <div className="text-[15px] font-medium text-ink-primary">
                Express allocation protocol
              </div>
              <p className="text-[14px] leading-[1.6] text-ink-secondary">
                Winning principals receive the verified buyer roster within 24 hours of tender closure.
              </p>
            </div>
          </div>
        </div>
      </main>

      <PlaceBidDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        pool={activePoolForBid}
        onSubmitBid={handleBidSubmitted}
      />

      <MemberAccessModal
        isOpen={isMemberAccessOpen}
        onClose={() => setIsMemberAccessOpen(false)}
      />

      <Footer />
    </div>
  );
}
