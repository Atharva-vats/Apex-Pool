"use client";

import React from "react";
import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-canvas border-t border-line text-ink-secondary">
      {/* Manifesto Band */}
      <div className="border-b border-line py-16 md:py-20">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-3">
            <p className="eyebrow">The Apex Syndicate Manifesto</p>
            <h3 className="font-serif text-[28px] md:text-[36px] leading-[1.15] text-ink-primary">
              Democratizing institutional fleet leverage
            </h3>
            <p className="text-[15px] leading-[1.6] text-ink-secondary max-w-2xl">
              Automobile dealerships in India operate on volume quotas set by manufacturers. Solo walk-in buyers absorb retail margin overhead. By organizing verified retail intent into structured cohorts, Apex Pool unlocks wholesale fleet terms for individual buyers.
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="p-6 rounded-card bg-surface border border-line space-y-2">
              <div className="text-[15px] font-medium text-ink-primary">
                Direct OEM Invoicing
              </div>
              <p className="text-[14px] leading-[1.6] text-ink-secondary">
                Zero third-party title transfers. Invoices are issued directly to the buyer by authorized dealerships.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Links Grid */}
      <div className="py-12 md:py-16 container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-3">
            <Link href="/" className="font-serif text-2xl tracking-display text-ink-primary">
              Apex Pool
            </Link>
            <p className="text-[14px] leading-[1.6] text-ink-secondary max-w-sm">
              India&apos;s collective vehicle acquisition syndicate across Delhi NCR, Gurugram, Mumbai, and Bengaluru.
            </p>
            <div className="text-[13px] text-ink-muted">
              Mon – Sat · 09:00 – 20:00 IST
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[14px] font-medium text-ink-primary">Active Drops</div>
            <ul className="space-y-2 text-[14px]">
              <li>
                <Link href="/pool/creta-n-line" className="hover:text-ink-primary transition-colors">
                  Hyundai Creta N-Line
                </Link>
              </li>
              <li>
                <Link href="/pool/xuv700-ax7l" className="hover:text-ink-primary transition-colors">
                  Mahindra XUV700 AX7L
                </Link>
              </li>
              <li>
                <Link href="/pool/harrier-dark" className="hover:text-ink-primary transition-colors">
                  Tata Harrier Dark Edition
                </Link>
              </li>
              <li>
                <Link href="/pool/virtus-gt" className="hover:text-ink-primary transition-colors">
                  Skoda Virtus GT Plus
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[14px] font-medium text-ink-primary">Metro Hubs</div>
            <ul className="space-y-2 text-[14px]">
              <li>Delhi NCR (Okhla Hub)</li>
              <li>Gurugram (Golf Course Rd)</li>
              <li>Mumbai (Bandra West)</li>
              <li>Bengaluru (Indiranagar)</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-[14px] font-medium text-ink-primary">Platform</div>
            <ul className="space-y-2 text-[14px]">
              <li>
                <Link href="/explore" className="hover:text-ink-primary transition-colors">
                  Showroom Grid
                </Link>
              </li>
              <li>
                <Link href="/dealer" className="hover:text-ink-primary transition-colors">
                  Dealer Bidding Terminal
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-ink-primary transition-colors">
                  Escrow Safeguard Framework
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-ink-muted">
          <div>© 2026 Apex Pool India Private Limited. All rights reserved.</div>
          <div>Direct Dealership Billing · Escrow Protected</div>
        </div>
      </div>
    </footer>
  );
};
