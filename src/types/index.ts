export interface DiscountTier {
  buyersRequired: number;
  discountAmount: number; // in INR
  label: string;
  isUnlocked: boolean;
  perks: string[];
}

export interface DealerBid {
  dealerName: string;
  city: string;
  authorizedBrand: string;
  bidDiscount: number;
  deliveryLeadWeeks: string;
  rating: number;
  verifiedPrincipal: boolean;
  bidTimestamp: string;
  includedExtra?: string;
}

export interface CarVariant {
  name: string;
  price: number; // Ex-showroom in INR
  transmission: string;
  fuel: 'Petrol' | 'Diesel' | 'EV' | 'Hybrid';
  badge?: string;
}

export interface CarPool {
  id: string;
  make: string;
  model: string;
  variant: string;
  edition: string;
  segment: 'Performance SUV' | 'Luxury Compact' | 'Executive Sedan' | 'Electric Performance';
  fuelType: 'Petrol' | 'Diesel' | 'EV' | 'Hybrid';
  availableFuels: ('Petrol' | 'Diesel' | 'EV' | 'Hybrid')[];
  basePrice: number; // in INR
  currentDiscount: number; // in INR
  targetDiscount: number; // in INR max tier
  currentBuyers: number;
  targetBuyers: number;
  daysRemaining: number;
  closingDate: string;
  activeCity: string;
  availableCities: string[];
  imageUrl: string;
  studioGlowColor: string; // e.g., 'rgba(245, 158, 11, 0.15)'
  accentHue: 'amber' | 'crimson' | 'platinum';
  specs: {
    engine: string;
    power: string;
    torque: string;
    transmission: string;
    fuel: string;
    mileage: string;
  };
  variantsList: CarVariant[];
  pricingBreakdown: {
    exShowroom: number;
    rto: number;
    dealerInsurance: number;
    syndicateInsurance: number;
    dealerLogisticsFee: number;
    tcs: number;
    fastagAndReg: number;
  };
  tiers: DiscountTier[];
  dealerBids: DealerBid[];
  poolLeaderNotes: string;
  dealerLocationHub: string;
  escrowDeposit: number;
  includedPerks: string[];
  cityHubTelemetry: {
    activeMembersInCity: number;
    cityHubName: string;
    nextMilestoneDiscount: number;
    nextMilestoneSpots: number;
  };
}

export interface CityOption {
  id: string;
  name: string;
  tagline: string;
  activeSyndicates: number;
  totalSavingsSecured: string;
}

export interface SyndicateActivity {
  id: string;
  buyerName: string;
  location: string;
  carModel: string;
  action: 'joined' | 'unlocked_tier' | 'dealer_bid' | 'delivered';
  amount: string;
  timeAgo: string;
}
