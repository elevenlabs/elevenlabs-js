import * as core from '../../core';

export const PendingSubscriptionSwitchResponseModelNextTier = {
  Free: 'free',
  Starter: 'starter',
  Go: 'go',
  Creator: 'creator',
  Pro: 'pro',
  GrowingBusiness: 'growing_business',
  Scale20240810: 'scale_2024_08_10',
  GrantTier120250723: 'grant_tier_1_2025_07_23',
  GrantTier220250723: 'grant_tier_2_2025_07_23',
  Grant: 'grant',
  Trial: 'trial',
  Enterprise: 'enterprise',
} as const;

export type PendingSubscriptionSwitchResponseModelNextTier =
  (typeof PendingSubscriptionSwitchResponseModelNextTier)[keyof typeof PendingSubscriptionSwitchResponseModelNextTier];

export const pendingSubscriptionSwitchResponseModelNextTier: core.serialization.Schema<
  any,
  PendingSubscriptionSwitchResponseModelNextTier
> = core.serialization.enum_([
  'free',
  'starter',
  'go',
  'creator',
  'pro',
  'growing_business',
  'scale_2024_08_10',
  'grant_tier_1_2025_07_23',
  'grant_tier_2_2025_07_23',
  'grant',
  'trial',
  'enterprise',
]);
