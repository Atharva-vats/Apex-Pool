"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CarPool } from "../types";
import { formatINR } from "../lib/utils";
import { ArrowRight } from "lucide-react";

interface PoolCardProps {
  pool: CarPool;
  onInspect: (pool: CarPool) => void;
  onJoin: (pool: CarPool) => void;
}

export const PoolCard: React.FC<PoolCardProps> = ({ pool, onInspect }) => {
  const percentComplete = Math.min(
    100,
    Math.round((pool.currentBuyers / pool.targetBuyers) * 100)
  );

  const effectivePrice = pool.basePrice - pool.currentDiscount;

  return (
    <article className="card-editorial flex-none w-[340px] sm:w-[380px] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        {/* Clean Studio Image Frame */}
        <div className="relative w-full aspect-[16/10] bg-surface-subtle border-b border-line">
          <Image
            src={pool.imageUrl}
            alt={`${pool.make} ${pool.model}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 340px, 380px"
          />
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-5">
          {/* Metadata & Title */}
          <div>
            <div className="flex items-center justify-between text-[13px] text-ink-muted tabular-nums mb-1.5">
              <span>
                {pool.make} · {pool.segment}
              </span>
              <span>{pool.daysRemaining} days left</span>
            </div>
            <h3 className="font-serif text-[28px] leading-[1.12] tracking-display text-ink-primary">
              {pool.model}
            </h3>
            <p className="text-[14px] text-ink-secondary mt-1">
              {pool.variant}
            </p>
          </div>

          {/* Savings & Quorum Progress */}
          <div className="p-4 rounded-input bg-canvas border border-line space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[14px] text-ink-secondary">
                Current saving
              </span>
              <span className="text-[18px] font-semibold text-accent tabular-nums">
                {formatINR(pool.currentDiscount)} off
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="w-full h-1.5 rounded-full bg-line overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent transition-all duration-500"
                  style={{ width: `${percentComplete}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[13px] text-ink-muted tabular-nums">
                <span>
                  {pool.currentBuyers} / {pool.targetBuyers} buyers joined
                </span>
                <span>Next goal {formatINR(pool.targetDiscount)}</span>
              </div>
            </div>
          </div>

          {/* Price Comparison */}
          <div className="flex items-baseline justify-between pt-1">
            <div>
              <div className="text-[13px] text-ink-muted">Showroom price</div>
              <div className="text-[15px] text-ink-secondary line-through tabular-nums">
                {formatINR(pool.basePrice)}
              </div>
            </div>
            <div className="text-right">
              <div className="text-[13px] text-ink-muted">Group price</div>
              <div className="text-[20px] font-semibold text-ink-primary tabular-nums">
                {formatINR(effectivePrice)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 pb-6 pt-4 border-t border-line flex items-center gap-3">
        <button
          type="button"
          onClick={() => onInspect(pool)}
          className="btn-secondary flex-1"
        >
          Details
        </button>

        <Link href={`/pool/${pool.id}`} className="btn-primary flex-1">
          <span>Join this group</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
};
