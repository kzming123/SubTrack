
export enum BillingCycle {
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly'
}

export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP'
}

export enum SubStatus {
  ACTIVE = 'Active',
  TRIAL = 'Trial',
  CANCELLED = 'Cancelled',
  REVIEW = 'Under Review'
}

export interface Subscription {
  id: string;
  name: string;
  price: number;
  currency: Currency;
  billingCycle: BillingCycle;
  nextRenewal: string;
  owner: string;
  category: string;
  status: SubStatus;
  autoRenew: boolean;
}

export interface DashboardStats {
  totalMonthlySpend: number;
  upcomingRenewalsCount: number;
  unassignedCount: number;
  totalActiveSubs: number;
}
