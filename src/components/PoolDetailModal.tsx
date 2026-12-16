"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CarPool } from "../types";
import { formatINR } from "../lib/utils";
import { X, Check, Lock, ArrowRight } from "lucide-react";

interface PoolDetailModalProps {
  pool: CarPool | null;
  isOpen: boolean;
  onClose: () => void;
  onJoin: (pool: CarPool) => void;
}

export const PoolDetailModal: React.FC<PoolDetailModalProps> = ({
  pool,
  isOpen,
  onClose,
  onJoin,
}) => {
  const [activeTab, setActiveTab] = useState<"tiers" | "bids" | "specs">("tiers");

  if (!isOpen || !pool) return null;

  const effectivePrice = pool.basePrice - pool.currentDiscount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/45 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl card-editorial overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-line bg-surface">
          <div>
            <p className="eyebrow">Syndicate Dossier</p>
            <h2 className="font-serif text-[32px] leading-[1.1] text-ink-primary mt-1">
              {pool.make} {pool.model}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-line hover:bg-surface-subtle flex items-center justify-center text-ink-secondary transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[72vh] overflow-y-auto space-y-6 bg-canvas">
          {/* Top Overview */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center card-editorial p-5">
            <div className="md:col-span-7 relative h-52 rounded-input bg-surface-subtle overflow-hidden border border-line">
              <Image
                src={pool.imageUrl}
                alt={`${pool.make} ${pool.model}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </div>

            <div className="md:col-span-5 space-y-3">
              <div>
                <div className="text-[13px] text-ink-muted">Variant &amp; finish</div>
                <div className="text-[16px] font-medium text-ink-primary mt-0.5">
                  {pool.variant}
                </div>
                <div className="text-[14px] text-ink-secondary">{pool.edition}</div>
              </div>

              <div className="pt-3 border-t border-line space-y-1.5 text-[14px] tabular-nums">
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Ex-showroom</span>
                  <span className="text-ink-muted line-through">
                    {formatINR(pool.basePrice)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-secondary">Current cut</span>
                  <span className="text-accent font-semibold">
                    -{formatINR(pool.currentDiscount)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-line text-[16px] font-semibold text-ink-primary">
                  <span>Syndicate price</span>
                  <span>{formatINR(effectivePrice)}</span>
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between text-[13px] text-ink-muted tabular-nums">
                <span>Closes in {pool.daysRemaining} days</span>
                <span className="text-savings font-medium">
                  {pool.currentBuyers} active buyers
                </span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-line gap-6">
            <button
              type="button"
              onClick={() => setActiveTab("tiers")}
              className={`pb-3 text-[15px] font-medium border-b-2 transition-colors ${
                activeTab === "tiers"
                  ? "border-accent text-ink-primary"
                  : "border-transparent text-ink-muted hover:text-ink-primary"
              }`}
            >
              Discount tiers ({pool.tiers.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("bids")}
              className={`pb-3 text-[15px] font-medium border-b-2 transition-colors ${
                activeTab === "bids"
                  ? "border-accent text-ink-primary"
                  : "border-transparent text-ink-muted hover:text-ink-primary"
              }`}
            >
              Dealer tenders ({pool.dealerBids.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("specs")}
              className={`pb-3 text-[15px] font-medium border-b-2 transition-colors ${
                activeTab === "specs"
                  ? "border-accent text-ink-primary"
                  : "border-transparent text-ink-muted hover:text-ink-primary"
              }`}
            >
              Technical specifications
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "tiers" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pool.tiers.map((tier, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-card border space-y-3 ${
                    tier.isUnlocked
                      ? "bg-surface border-accent"
                      : "bg-surface-subtle border-line opacity-80"
                  }`}
                >
                  <div className="flex items-center justify-between text-[13px] tabular-nums">
                    <span className="text-ink-muted">{tier.buyersRequired} buyers</span>
                    {tier.isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-savings font-medium">
                        <Check className="w-3.5 h-3.5" /> Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-ink-muted">
                        <Lock className="w-3.5 h-3.5" /> Target
                      </span>
                    )}
                  </div>

                  <div className="text-[20px] font-semibold text-accent tabular-nums">
                    {formatINR(tier.discountAmount)} off
                  </div>

                  <div className="text-[14px] font-medium text-ink-primary">
                    {tier.label}
                  </div>

                  <ul className="space-y-1.5 text-[13px] text-ink-secondary">
                    {tier.perks.map((p, pIdx) => (
                      <li key={pIdx}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === "bids" && (
            <div className="space-y-3">
              {pool.dealerBids.map((bid, bIdx) => (
                <div
                  key={bIdx}
                  className="p-5 rounded-card bg-surface border border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[15px] font-medium text-ink-primary">
                      {bid.dealerName}
                    </div>
                    <div className="text-[13px] text-ink-secondary">
                      {bid.authorizedBrand} · {bid.city} · Lead time: {bid.deliveryLeadWeeks}
                    </div>
                  </div>
                  <div className="sm:text-right tabular-nums">
                    <div className="text-[18px] font-semibold text-accent">
                      -{formatINR(bid.bidDiscount)}
                    </div>
                    <div className="text-[13px] text-ink-muted">
                      Submitted {bid.bidTimestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "specs" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { label: "Engine", val: pool.specs.engine },
                { label: "Power", val: pool.specs.power },
                { label: "Torque", val: pool.specs.torque },
                { label: "Transmission", val: pool.specs.transmission },
                { label: "Economy", val: `${pool.specs.fuel} · ${pool.specs.mileage}` },
                { label: "Delivery hub", val: pool.dealerLocationHub },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 rounded-input bg-surface border border-line"
                >
                  <div className="text-[12px] text-ink-muted">{spec.label}</div>
                  <div className="text-[14px] font-medium text-ink-primary mt-1">
                    {spec.val}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-line bg-surface flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[14px] text-ink-secondary tabular-nums">
            Refundable token: <span className="font-semibold text-ink-primary">{formatINR(pool.escrowDeposit)}</span>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1 sm:flex-initial"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJoin(pool);
              }}
              className="btn-primary flex-1 sm:flex-initial"
            >
              <span>Join syndicate cohort</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
