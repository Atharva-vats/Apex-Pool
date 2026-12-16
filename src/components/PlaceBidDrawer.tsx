"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CarPool, DealerBid } from "@/types";
import { formatINR } from "@/lib/utils";
import confetti from "canvas-confetti";
import { X, Check, ArrowRight, CheckCircle2 } from "lucide-react";

interface PlaceBidDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pool: CarPool | null;
  onSubmitBid: (poolId: string, bid: DealerBid) => void;
}

const AVAILABLE_PERKS = [
  "Zero Handling / Depot Charges (Waived)",
  "5-Year Extended Warranty Included",
  "Ceramic Paint Protection Coating",
  "Official 3D Floor Matting & Boot Liner",
  "Priority Factory Allocation Dispatch",
  "Complimentary 1-Yr Roadside Assistance",
];

const DELIVERY_WINDOWS = [
  "7 to 10 Days (Immediate Stockyard Dispatch)",
  "2 Weeks (Factory Batch In-Transit)",
  "3 Weeks (Next Monthly Allocation)",
  "4 Weeks",
];

export const PlaceBidDrawer: React.FC<PlaceBidDrawerProps> = ({
  isOpen,
  onClose,
  pool,
  onSubmitBid,
}) => {
  const [dealerName, setDealerName] = useState("Tafe Access Flagship Principal");
  const [discountAmount, setDiscountAmount] = useState<number>(
    pool ? pool.currentDiscount + 10000 : 75000
  );
  const [selectedPerks, setSelectedPerks] = useState<string[]>([
    "Zero Handling / Depot Charges (Waived)",
    "Priority Factory Allocation Dispatch",
  ]);
  const [deliveryWindow, setDeliveryWindow] = useState(
    "2 Weeks (Factory Batch In-Transit)"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  React.useEffect(() => {
    if (pool) {
      setDiscountAmount(pool.currentDiscount + 10000);
    }
  }, [pool]);

  if (!isOpen || !pool) return null;

  const togglePerk = (perk: string) => {
    if (selectedPerks.includes(perk)) {
      setSelectedPerks(selectedPerks.filter((p) => p !== perk));
    } else {
      setSelectedPerks([...selectedPerks, perk]);
    }
  };

  const totalBatchConcession = discountAmount * pool.currentBuyers;
  const totalBatchGross = pool.basePrice * pool.currentBuyers;
  const netBatchInvoice = totalBatchGross - totalBatchConcession;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newBid: DealerBid = {
        dealerName,
        city: pool.activeCity,
        authorizedBrand: `${pool.make} India Authorized Dealership`,
        bidDiscount: discountAmount,
        deliveryLeadWeeks: deliveryWindow.split(" ")[0] || "2 Weeks",
        rating: 4.95,
        verifiedPrincipal: true,
        bidTimestamp: "Just now",
        includedExtra: selectedPerks.join(" · "),
      };

      onSubmitBid(pool.id, newBid);
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.5 },
        colors: ["#0F3D2E", "#1F7A4D", "#111111", "#E4E0D9"],
      });
    }, 900);
  };

  const handleFinish = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 32, stiffness: 320 }}
          className="w-screen max-w-xl bg-surface border-l border-line shadow-soft flex flex-col justify-between overflow-y-auto font-sans"
        >
          {/* Header */}
          <div className="p-6 border-b border-line bg-surface sticky top-0 z-20 flex items-center justify-between">
            <div>
              <p className="eyebrow">Authorized Dealer Tender</p>
              <h3 className="font-serif text-[28px] leading-[1.15] text-ink-primary mt-1">
                Place bulk fleet bid
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-line hover:bg-surface-subtle flex items-center justify-center text-ink-secondary transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6 flex-1">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Cohort Summary */}
                <div className="p-5 rounded-card bg-canvas border border-line space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-[13px] text-ink-muted">Target cohort</div>
                      <div className="font-serif text-[24px] leading-[1.15] text-ink-primary">
                        {pool.make} {pool.model}
                      </div>
                      <div className="text-[14px] text-ink-secondary">{pool.variant}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[13px] text-ink-muted">Ready buyers</div>
                      <div className="text-[18px] font-semibold text-savings tabular-nums">
                        {pool.currentBuyers} units
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-line flex justify-between text-[14px] tabular-nums">
                    <span className="text-ink-secondary">Current highest rebate</span>
                    <span className="font-semibold text-accent">
                      {formatINR(pool.currentDiscount)} / car
                    </span>
                  </div>
                  <div className="flex justify-between text-[14px] tabular-nums">
                    <span className="text-ink-secondary">Gross batch volume</span>
                    <span className="font-medium text-ink-primary">
                      {formatINR(totalBatchGross, true)}
                    </span>
                  </div>
                </div>

                {/* Principal Name */}
                <div className="space-y-2">
                  <label className="block text-[14px] font-medium text-ink-primary">
                    Dealership principal / group name
                  </label>
                  <input
                    type="text"
                    required
                    value={dealerName}
                    onChange={(e) => setDealerName(e.target.value)}
                    placeholder="e.g. Landmark Auto Flagship Principal"
                    className="input-editorial"
                  />
                </div>

                {/* Per-Car Discount Input */}
                <div className="p-5 rounded-card bg-canvas border border-line space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <label className="text-[14px] font-medium text-ink-primary">
                      Per-car cash discount (₹)
                    </label>
                    <span className="text-[13px] text-accent tabular-nums">
                      Min recommended: {formatINR(pool.currentDiscount + 5000)}
                    </span>
                  </div>

                  <input
                    type="number"
                    step="1000"
                    min={pool.currentDiscount}
                    max={250000}
                    value={discountAmount}
                    onChange={(e) => setDiscountAmount(Number(e.target.value))}
                    className="input-editorial font-semibold text-[18px] tabular-nums"
                  />

                  <div className="pt-2 space-y-1.5 text-[14px] tabular-nums">
                    <div className="flex justify-between text-ink-secondary">
                      <span>Total batch concession ({pool.currentBuyers} cars)</span>
                      <span className="text-accent font-medium">
                        -{formatINR(totalBatchConcession)}
                      </span>
                    </div>
                    <div className="flex justify-between text-ink-secondary">
                      <span>Net showroom invoiced value</span>
                      <span className="text-savings font-semibold">
                        {formatINR(netBatchInvoice, true)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Value-Add Perks */}
                <div className="space-y-2.5">
                  <label className="block text-[14px] font-medium text-ink-primary">
                    Value-add perks included
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {AVAILABLE_PERKS.map((perk) => {
                      const isSelected = selectedPerks.includes(perk);
                      return (
                        <button
                          key={perk}
                          type="button"
                          onClick={() => togglePerk(perk)}
                          className={`px-3.5 py-2 rounded-full text-[13px] border transition-colors flex items-center gap-2 ${
                            isSelected
                              ? "bg-accent text-accent-foreground border-accent"
                              : "bg-transparent text-ink-secondary border-line hover:bg-surface-subtle hover:text-ink-primary"
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5" />}
                          <span>{perk}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Delivery Window */}
                <div className="space-y-2.5">
                  <label className="block text-[14px] font-medium text-ink-primary">
                    Delivery commitment window
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {DELIVERY_WINDOWS.map((windowLabel) => {
                      const isSelected = deliveryWindow === windowLabel;
                      return (
                        <button
                          key={windowLabel}
                          type="button"
                          onClick={() => setDeliveryWindow(windowLabel)}
                          className={`p-3 rounded-input border text-left text-[13px] transition-colors ${
                            isSelected
                              ? "bg-accent-tint border-accent text-ink-primary font-medium"
                              : "bg-canvas border-line text-ink-secondary hover:bg-surface-subtle"
                          }`}
                        >
                          {windowLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="text-[13px] leading-[1.6] text-ink-muted">
                  Submitting this tender binds your dealership to honor individual billing at this discount if awarded the cohort.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting || discountAmount <= 0}
                  className="btn-primary w-full"
                >
                  {isSubmitting ? (
                    <span>Submitting tender...</span>
                  ) : (
                    <>
                      <span>Submit bulk fleet tender</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="py-10 text-center space-y-5">
                <div className="w-12 h-12 mx-auto rounded-full bg-savings-tint text-savings flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <p className="eyebrow">Tender Broadcast Live</p>
                  <h4 className="font-serif text-[28px] text-ink-primary">
                    Bulk bid submitted
                  </h4>
                  <p className="text-[15px] text-ink-secondary max-w-sm mx-auto leading-[1.6]">
                    Your offer of{" "}
                    <span className="font-semibold text-accent tabular-nums">
                      {formatINR(discountAmount)} / car
                    </span>{" "}
                    for {pool.make} {pool.model} is now live in the Deal Room.
                  </p>
                </div>

                <div className="p-5 rounded-card bg-canvas border border-line text-left space-y-2.5 text-[14px] tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Dealer principal</span>
                    <span className="font-medium text-ink-primary">{dealerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Net batch invoice</span>
                    <span className="font-semibold text-savings">
                      {formatINR(netBatchInvoice, true)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">Delivery window</span>
                    <span className="text-ink-primary">{deliveryWindow}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleFinish}
                  className="btn-secondary w-full"
                >
                  Return to bidding terminal
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
