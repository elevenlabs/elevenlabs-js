import * as core from '../../core';

export const LockReason = {
  TrialEnded: 'trial_ended',
  SubscriptionDowngrade: 'subscription_downgrade',
  ExposedPublicly: 'exposed_publicly',
  SelfDisabled: 'self_disabled',
} as const;

export type LockReason = (typeof LockReason)[keyof typeof LockReason];

export const lockReason: core.serialization.Schema<any, LockReason> = core.serialization.enum_([
  'trial_ended',
  'subscription_downgrade',
  'exposed_publicly',
  'self_disabled',
]);
