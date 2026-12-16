"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { CarPool, CarVariant } from "@/types";
import { formatINR } from "@/lib/utils";
import { X, CheckCircle2, QrCode, Smartphone, Copy, Check, Lock } from "lucide-react";

interface UpiCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  car: CarPool;
  selectedVariant: CarVariant;
  selectedFuel: string;
  selectedCity: string;
  effectiveOnRoadPrice: number;
  totalSavings: number;
  onSuccess: () => void;
}

export const UpiCheckoutModal: React.FC<UpiCheckoutModalProps> = ({
  isOpen,
  onClose,
  car,
  selectedVariant,
  selectedCity,
  effectiveOnRoadPrice,
  totalSavings,
  onSuccess,
}) => {
  const [upiMethod, setUpiMethod] = useState<"qr" | "id">("qr");
  const [upiIdInput, setUpiIdInput] = useState("");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [membershipId, setMembershipId] = useState("");

  if (!isOpen) return null;

  const syndicateVpa = "apexpool.escrow@icici";

  const handleCopy = () => {
    navigator.clipboard.writeText(syndicateVpa);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const generatedId = `APX-${car.id.substring(0, 4).toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;
      setMembershipId(generatedId);
      setIsDone(true);
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#0F3D2E", "#1F7A4D", "#111111", "#E4E0D9"],
      });
      onSuccess();
    }, 1000);
  };

  const handleFinish = () => {
    setIsDone(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/45 backdrop-blur-sm">
      <div className="relative w-full max-w-lg card-editorial overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-line bg-surface">
          <div>
            <p className="eyebrow">Escrow Reservation · 100% Refundable</p>
            <h3 className="font-serif text-[26px] leading-[1.15] text-ink-primary mt-1">
              Lock syndicate allocation
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-line hover:bg-surface-subtle flex items-center justify-center text-ink-secondary transition-colors"
            aria-label="Close checkout"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 bg-canvas">
          {!isDone ? (
            <div className="space-y-5">
              {/* Allocation Summary */}
              <div className="p-4 rounded-input bg-surface border border-line space-y-2.5 text-[14px] tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-ink-primary">
                    {car.make} {car.model}
                  </span>
                  <span className="text-ink-secondary">{selectedCity}</span>
                </div>

                <div className="pt-2 border-t border-line flex items-center justify-between">
                  <span className="text-ink-secondary">Variant</span>
                  <span className="text-ink-primary">{selectedVariant.name}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-ink-secondary">Savings locked</span>
                  <span className="font-semibold text-accent">
                    {formatINR(totalSavings)}
                  </span>
                </div>

                <div className="pt-2 border-t border-line flex items-center justify-between text-[15px] font-semibold text-ink-primary">
                  <span>Estimated on-road</span>
                  <span>{formatINR(effectiveOnRoadPrice)}</span>
                </div>
              </div>

              {/* Token Amount */}
              <div className="p-4 rounded-input bg-surface-subtle border border-line flex items-center justify-between">
                <div>
                  <div className="text-[14px] font-medium text-ink-primary">
                    Refundable escrow token
                  </div>
                  <div className="text-[13px] text-ink-secondary">
                    Credited directly toward your dealer invoice
                  </div>
                </div>
                <div className="text-[24px] font-semibold text-accent tabular-nums">
                  ₹999
                </div>
              </div>

              {/* Payment Tabs */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 p-1 rounded-full bg-surface-subtle border border-line">
                  <button
                    type="button"
                    onClick={() => setUpiMethod("qr")}
                    className={`h-10 rounded-full text-[14px] font-medium flex items-center justify-center gap-2 transition-colors ${
                      upiMethod === "qr"
                        ? "bg-surface text-ink-primary border border-line"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Scan UPI QR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUpiMethod("id")}
                    className={`h-10 rounded-full text-[14px] font-medium flex items-center justify-center gap-2 transition-colors ${
                      upiMethod === "id"
                        ? "bg-surface text-ink-primary border border-line"
                        : "text-ink-secondary hover:text-ink-primary"
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Enter UPI ID</span>
                  </button>
                </div>

                {upiMethod === "qr" ? (
                  <div className="p-5 rounded-input bg-surface border border-line flex flex-col items-center text-center space-y-3">
                    <div className="w-36 h-36 rounded-input bg-canvas border border-line p-3 flex flex-col justify-between">
                      <div className="flex justify-between">
                        <div className="w-7 h-7 border border-accent p-1 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-accent" />
                        </div>
                        <div className="w-7 h-7 border border-accent p-1 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-accent" />
                        </div>
                      </div>
                      <div className="text-[13px] font-semibold text-ink-primary tabular-nums">
                        ₹999
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="w-7 h-7 border border-accent p-1 flex items-center justify-center">
                          <div className="w-2.5 h-2.5 bg-accent" />
                        </div>
                        <span className="text-[11px] text-ink-muted">ICICI Escrow</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[14px] font-medium text-ink-primary">
                        Scan with any Indian UPI app
                      </div>
                      <div className="flex items-center justify-center gap-2 text-[13px] text-ink-secondary">
                        <span>{syndicateVpa}</span>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="p-1 hover:text-ink-primary"
                          title="Copy UPI ID"
                        >
                          {copiedUpi ? (
                            <Check className="w-3.5 h-3.5 text-savings" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="block text-[14px] font-medium text-ink-primary">
                        Your UPI ID
                      </label>
                      <input
                        type="text"
                        placeholder="yourname@okhdfcbank"
                        value={upiIdInput}
                        onChange={(e) => setUpiIdInput(e.target.value)}
                        className="input-editorial"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {["buyer@gpay", "buyer@ybl", "buyer@paytm"].map((sample, i) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => setUpiIdInput(sample)}
                          className="h-10 rounded-input bg-surface hover:bg-surface-subtle border border-line text-[13px] text-ink-secondary transition-colors"
                        >
                          {["GPay", "PhonePe", "Paytm"][i]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2.5 text-[13px] text-ink-secondary">
                <Lock className="w-4 h-4 text-savings shrink-0 mt-0.5" />
                <span>
                  100% refundable escrow. Automatically returned if you withdraw or if dealer terms do not match your cohort quote.
                </span>
              </div>

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleSimulatePayment}
                className="btn-primary w-full"
              >
                {isProcessing ? "Verifying bank escrow..." : "Authorize ₹999 & lock spot"}
              </button>
            </div>
          ) : (
            <div className="text-center py-4 space-y-5">
              <div className="w-12 h-12 mx-auto rounded-full bg-savings-tint text-savings flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <p className="eyebrow">Allocation Bound</p>
                <h4 className="font-serif text-[28px] text-ink-primary">
                  Spot locked in {car.model} cohort
                </h4>
                <p className="text-[15px] text-ink-secondary max-w-sm mx-auto leading-[1.6]">
                  Your token is secured in the {selectedCity} syndicate pool. Tender documents are linked to your voucher.
                </p>
              </div>

              <div className="p-4 rounded-input bg-surface border border-line text-left space-y-2 text-[14px] tabular-nums">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Syndicate pass</span>
                  <span className="font-semibold text-accent">{membershipId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Effective savings</span>
                  <span className="font-semibold text-savings">
                    {formatINR(totalSavings)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Escrow transaction</span>
                  <span className="text-ink-primary">
                    TXN-UPI-{Math.floor(100000 + Math.random() * 900000)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleFinish}
                className="btn-secondary w-full"
              >
                Return to Deal Room
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
