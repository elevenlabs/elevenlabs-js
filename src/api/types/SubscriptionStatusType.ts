import * as core from '../../core';

export const SubscriptionStatusType = {
  Trialing: 'trialing',
  Active: 'active',
  Incomplete: 'incomplete',
  PastDue: 'past_due',
  Free: 'free',
  FreeDisabled: 'free_disabled',
} as const;

export type SubscriptionStatusType =
  (typeof SubscriptionStatusType)[keyof typeof SubscriptionStatusType];

export const subscriptionStatusType: core.serialization.Schema<any, SubscriptionStatusType> =
  core.serialization.enum_([
    'trialing',
    'active',
    'incomplete',
    'past_due',
    'free',
    'free_disabled',
  ]);
