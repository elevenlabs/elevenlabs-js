import * as core from '../../core';

export const ReceptionGrantReason = {
  NewSubscription: 'new_subscription',
  Renewal: 'renewal',
  TierChange: 'tier_change',
  AnnualRefresh: 'annual_refresh',
  Trial: 'trial',
  Admin: 'admin',
  SubscriptionEnded: 'subscription_ended',
} as const;

export type ReceptionGrantReason = (typeof ReceptionGrantReason)[keyof typeof ReceptionGrantReason];

export const receptionGrantReason: core.serialization.Schema<any, ReceptionGrantReason> =
  core.serialization.enum_([
    'new_subscription',
    'renewal',
    'tier_change',
    'annual_refresh',
    'trial',
    'admin',
    'subscription_ended',
  ]);
