"use client";

import React, { useState } from "react";
import { X, ArrowRight, CheckCircle2 } from "lucide-react";

interface MemberAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MemberAccessModal: React.FC<MemberAccessModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setPhoneNumber("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/45 backdrop-blur-sm">
      <div className="relative w-full max-w-md card-editorial p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-line">
          <div>
            <p className="eyebrow">Member Portal</p>
            <h3 className="font-serif text-[28px] leading-[1.1] text-ink-primary mt-1">
              Cohort member access
            </h3>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-10 h-10 rounded-full border border-line hover:bg-surface-subtle flex items-center justify-center text-ink-secondary transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <p className="text-[15px] text-ink-secondary leading-[1.6]">
              Enter your registered mobile number to view sealed dealership tender documents and delivery allocation timelines.
            </p>

            <div className="space-y-1.5">
              <label className="block text-[14px] font-medium text-ink-primary">
                Registered mobile number
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[15px] text-ink-muted tabular-nums">
                  +91
                </span>
                <input
                  type="tel"
                  required
                  placeholder="98765 43210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="input-editorial pl-14 tabular-nums"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isVerifying || phoneNumber.length < 8}
              className="btn-primary w-full"
            >
              {isVerifying ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <span>Request syndicate OTP</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-5 text-center py-2">
            <div className="w-12 h-12 mx-auto rounded-full bg-savings-tint text-savings flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="text-[17px] font-semibold text-ink-primary">
                OTP transmitted via SMS
              </div>
              <p className="text-[14px] text-ink-secondary tabular-nums">
                Access code dispatched to +91 {phoneNumber}. Demo session authorized.
              </p>
            </div>

            <div className="p-4 rounded-input bg-canvas border border-line text-left space-y-1.5">
              <div className="text-[12px] text-ink-muted">Active member cohort</div>
              <div className="text-[15px] font-medium text-ink-primary">
                Mahindra XUV700 AX7L · Gurugram Hub
              </div>
              <div className="text-[14px] text-accent font-medium tabular-nums">
                Tier 2 unlocked (₹1,12,000 off)
              </div>
              <div className="text-[13px] text-ink-secondary">
                Winning dealer: Koncept Mahindra Superhub
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="btn-secondary w-full"
            >
              Close portal
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
