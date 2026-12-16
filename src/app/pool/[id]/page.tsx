import React from "react";
import { CAR_POOLS } from "@/data/pools";
import { DealRoomClient } from "@/components/DealRoomClient";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return CAR_POOLS.map((pool) => ({
    id: pool.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const pool = CAR_POOLS.find((c) => c.id === params.id) || CAR_POOLS[0];
  return {
    title: `${pool.make} ${pool.model} Syndicate Deal Room | APEX POOL`,
    description: `Join verified buyers for ${pool.make} ${pool.model}. Command live fleet discounts of up to ${pool.targetDiscount} INR off authorized showroom quotes.`,
  };
}

export default function PoolPage({ params }: { params: { id: string } }) {
  return <DealRoomClient id={params.id} />;
}
