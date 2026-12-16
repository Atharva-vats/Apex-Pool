"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { CAR_POOLS } from "@/data/pools";
import { CarPool, DealerBid } from "@/types";

interface SyndicateContextType {
  pools: CarPool[];
  getPoolById: (id: string) => CarPool;
  addDealerBid: (poolId: string, bid: DealerBid) => void;
  incrementBuyers: (poolId: string) => void;
  resetAll: () => void;
}

const STORAGE_KEY = "apex_pools_store_v1";

const SyndicateContext = createContext<SyndicateContextType | undefined>(undefined);

export function SyndicateProvider({ children }: { children: React.ReactNode }) {
  const [pools, setPools] = useState<CarPool[]>(CAR_POOLS);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load persisted state from localStorage on client
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPools(parsed);
        }
      }
    } catch (e) {
      console.warn("Could not read from localStorage", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage when pools change
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pools));
      } catch (e) {
        console.warn("Could not save to localStorage", e);
      }
    }
  }, [pools, isInitialized]);

  const getPoolById = (id: string): CarPool => {
    return pools.find((p) => p.id === id) || CAR_POOLS.find((p) => p.id === id) || CAR_POOLS[0];
  };

  const addDealerBid = (poolId: string, newBid: DealerBid) => {
    setPools((prevPools) =>
      prevPools.map((pool) => {
        if (pool.id !== poolId) return pool;

        const updatedBids = [newBid, ...pool.dealerBids];
        const improvedDiscount = Math.max(pool.currentDiscount, newBid.bidDiscount);

        return {
          ...pool,
          dealerBids: updatedBids,
          currentDiscount: improvedDiscount,
          poolLeaderNotes: `New verified tender submitted by ${newBid.dealerName} for ₹${newBid.bidDiscount.toLocaleString("en-IN")} off!`,
        };
      })
    );
  };

  const incrementBuyers = (poolId: string) => {
    setPools((prevPools) =>
      prevPools.map((pool) => {
        if (pool.id !== poolId) return pool;
        return {
          ...pool,
          currentBuyers: pool.currentBuyers + 1,
        };
      })
    );
  };

  const resetAll = () => {
    setPools(CAR_POOLS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  return (
    <SyndicateContext.Provider
      value={{
        pools,
        getPoolById,
        addDealerBid,
        incrementBuyers,
        resetAll,
      }}
    >
      {children}
    </SyndicateContext.Provider>
  );
}

export function useSyndicateStore() {
  const context = useContext(SyndicateContext);
  if (!context) {
    // Graceful fallback if used outside provider
    return {
      pools: CAR_POOLS,
      getPoolById: (id: string) => CAR_POOLS.find((p) => p.id === id) || CAR_POOLS[0],
      addDealerBid: () => {},
      incrementBuyers: () => {},
      resetAll: () => {},
    };
  }
  return context;
}

