"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ShowcaseStrip } from "@/components/ShowcaseStrip";
import { HowItWorks } from "@/components/HowItWorks";
import { SyndicateCalculator } from "@/components/SyndicateCalculator";
import { DealerDesk } from "@/components/DealerDesk";
import { Footer } from "@/components/Footer";
import { PoolDetailModal } from "@/components/PoolDetailModal";
import { JoinPoolModal } from "@/components/JoinPoolModal";
import { MemberAccessModal } from "@/components/MemberAccessModal";
import { CAR_POOLS } from "@/data/pools";
import { CarPool } from "@/types";

export default function Home() {
  const [selectedCity, setSelectedCity] = useState("delhi-ncr");
  const [selectedSegment, setSelectedSegment] = useState("All Segments");
  const [inspectingPool, setInspectingPool] = useState<CarPool | null>(null);
  const [joiningPool, setJoiningPool] = useState<CarPool | null>(null);
  const [isMemberAccessOpen, setIsMemberAccessOpen] = useState(false);
  const [poolsState, setPoolsState] = useState<CarPool[]>(CAR_POOLS);

  const handleEnterPools = () => {
    const el = document.getElementById("active-pools");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleJoinedSuccess = (poolId: string) => {
    setPoolsState((prev) =>
      prev.map((p) => {
        if (p.id === poolId) {
          const newCount = p.currentBuyers + 1;
          return {
            ...p,
            currentBuyers: newCount,
          };
        }
        return p;
      })
    );
  };

  const handleSelectCarFromCalc = (carId: string) => {
    const found = poolsState.find((c) => c.id === carId) || poolsState[0];
    setJoiningPool(found);
  };

  return (
    <main className="min-h-screen bg-canvas text-ink-primary relative">
      {/* Minimalist Navigation */}
      <Navbar
        onOpenMemberAccess={() => setIsMemberAccessOpen(true)}
        activeCity={selectedCity}
        onSelectCity={setSelectedCity}
      />

      {/* Editorial Hero */}
      <Hero
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        selectedSegment={selectedSegment}
        onSelectSegment={setSelectedSegment}
        onEnterPools={handleEnterPools}
      />

      {/* Live Syndicate Drops Showcase */}
      <ShowcaseStrip
        selectedCity={selectedCity}
        selectedSegment={selectedSegment}
        onSelectCity={setSelectedCity}
        onSelectSegment={setSelectedSegment}
        onInspectPool={(pool) => setInspectingPool(pool)}
        onJoinPool={(pool) => setJoiningPool(pool)}
      />

      {/* Syndicate Margin Calculator */}
      <SyndicateCalculator onSelectCarToJoin={handleSelectCarFromCalc} />

      {/* 4-Stage Acquisition Protocol */}
      <HowItWorks />

      {/* Full-Width Dark Contrast Section: Dealer Tender Desk */}
      <DealerDesk />

      {/* Footer */}
      <Footer />

      {/* Pool Dossier Modal */}
      <PoolDetailModal
        pool={inspectingPool}
        isOpen={!!inspectingPool}
        onClose={() => setInspectingPool(null)}
        onJoin={(pool) => setJoiningPool(pool)}
      />

      {/* Join / Pledge Modal */}
      <JoinPoolModal
        pool={joiningPool}
        isOpen={!!joiningPool}
        onClose={() => setJoiningPool(null)}
        onJoinedSuccess={handleJoinedSuccess}
      />

      {/* Member Portal Access Modal */}
      <MemberAccessModal
        isOpen={isMemberAccessOpen}
        onClose={() => setIsMemberAccessOpen(false)}
      />
    </main>
  );
}
