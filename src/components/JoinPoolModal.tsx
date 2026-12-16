"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { CarPool } from "../types";
import { formatINR } from "../lib/utils";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

interface JoinPoolModalProps {
  pool: CarPool | null;
  isOpen: boolean;
  onClose: () => void;
  onJoinedSuccess: (poolId: string) => void;
}

export const JoinPoolModal: React.FC<JoinPoolModalProps> = ({
  pool,
  isOpen,
  onClose,
  onJoinedSuccess,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerCity, setBuyerCity] = useState("Delhi NCR");
  const [preferredColor, setPreferredColor] = useState("Stealth Obsidian Black");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !pool) return null;

  const triggerConfetti = () => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#0F3D2E", "#1F7A4D", "#111111", "#E4E0D9"],
    });
  };

  const handleSubmitPledge = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(4);
      triggerConfetti();
      onJoinedSuccess(pool.id);
    }, 900);
  };

  const handleResetAndClose = () => {
    setStep(1);
    setBuyerName("");
    setBuyerPhone("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/45 backdrop-blur-sm">
      <div className="relative w-full max-w-lg card-editorial overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-line bg-surface">
          <div>
            <p className="eyebrow">Step {Math.min(step, 3)} of 3</p>
            <h3 className="font-serif text-[26px] leading-[1.15] text-ink-primary mt-1">
              Join {pool.make} {pool.model} cohort
            </h3>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="w-10 h-10 rounded-full border border-line hover:bg-surface-subtle flex items-center justify-center text-ink-secondary transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 bg-canvas">
          {step === 1 && (
            <div className="space-y-5">
              <div className="p-4 rounded-input bg-surface border border-line flex justify-between items-center tabular-nums">
                <div>
                  <div className="text-[13px] text-ink-muted">Unlocked discount</div>
                  <div className="text-[18px] font-semibold text-accent">
                    {formatINR(pool.currentDiscount)} off
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[13px] text-ink-muted">Quorum</div>
                  <div className="text-[15px] font-medium text-ink-primary">
                    {pool.currentBuyers} of {pool.targetBuyers} buyers
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[14px] font-medium text-ink-primary">
                  Preferred exterior finish
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    "Stealth Obsidian Black",
                    "Shadow Matte Grey",
                    "Titanium Silver Metallic",
                    "Pearl Arctic White",
                  ].map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setPreferredColor(color)}
                      className={`p-3 rounded-input border text-left text-[13px] transition-colors ${
                        preferredColor === color
                          ? "bg-accent-tint border-accent text-ink-primary font-medium"
                          : "bg-surface border-line text-ink-secondary hover:bg-surface-subtle"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[14px] font-medium text-ink-primary">
                  Delivery metro hub
                </label>
                <select
                  value={buyerCity}
                  onChange={(e) => setBuyerCity(e.target.value)}
                  className="input-editorial"
                >
                  <option value="Delhi NCR">Delhi NCR (South Delhi &amp; Okhla)</option>
                  <option value="Gurugram">Gurugram (Golf Course Rd &amp; Cyber City)</option>
                  <option value="Mumbai">Mumbai (Bandra &amp; Chembur)</option>
                  <option value="Bengaluru">Bengaluru (Indiranagar &amp; Whitefield)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-primary w-full"
              >
                <span>Continue to verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <p className="text-[14px] text-ink-secondary leading-[1.6]">
                Only verified buyers enter the syndicate cohort so authorized dealership principals honor the sealed tender.
              </p>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[14px] font-medium text-ink-primary">
                    Full legal name (for dealer invoice)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya Rathore"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="input-editorial"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[14px] font-medium text-ink-primary">
                    Mobile number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="input-editorial"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary w-1/3"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!buyerName || !buyerPhone}
                  onClick={() => setStep(3)}
                  className="btn-primary w-2/3"
                >
                  <span>Proceed to escrow lock</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmitPledge} className="space-y-5">
              <div className="p-4 rounded-input bg-surface border border-line space-y-2">
                <div className="flex items-center justify-between text-[15px] tabular-nums">
                  <span className="text-ink-secondary">Escrow token</span>
                  <span className="font-semibold text-accent">
                    {formatINR(pool.escrowDeposit)}
                  </span>
                </div>
                <p className="text-[13px] text-ink-secondary leading-[1.6]">
                  Held securely in ICICI Syndicate Escrow. 100% refundable if the final dealership quote does not meet the locked {formatINR(pool.currentDiscount)} rebate.
                </p>
              </div>

              <div className="p-4 rounded-input bg-surface border border-line space-y-2 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-ink-muted">Buyer</span>
                  <span className="font-medium text-ink-primary">{buyerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Finish</span>
                  <span className="text-ink-primary">{preferredColor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">Metro hub</span>
                  <span className="text-ink-primary">{buyerCity}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full"
              >
                {isSubmitting ? "Locking syndicate slot..." : "Lock slot & join cohort"}
              </button>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-4 space-y-5">
              <div className="w-12 h-12 mx-auto rounded-full bg-savings-tint text-savings flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>

              <div className="space-y-2">
                <p className="eyebrow">Syndicate Member Pledged</p>
                <h4 className="font-serif text-[28px] text-ink-primary">
                  Slot locked successfully
                </h4>
                <p className="text-[15px] text-ink-secondary max-w-sm mx-auto leading-[1.6]">
                  Welcome aboard, <span className="font-medium text-ink-primary">{buyerName}</span>. Your {pool.make} {pool.model} allocation is registered in {buyerCity}.
                </p>
              </div>

              <div className="p-4 rounded-input bg-surface border border-line tabular-nums">
                <div className="text-[12px] text-ink-muted">Voucher reference</div>
                <div className="text-[16px] font-semibold text-accent mt-0.5">
                  APX-{pool.id.substring(0, 4).toUpperCase()}-
                  {Math.floor(1000 + Math.random() * 9000)}
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn-secondary w-full"
              >
                Return to dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
