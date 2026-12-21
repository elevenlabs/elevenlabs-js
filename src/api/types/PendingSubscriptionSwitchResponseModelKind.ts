import * as core from '../../core';

export const PendingSubscriptionSwitchResponseModelKind = {
  Change: 'change',
} as const;

export type PendingSubscriptionSwitchResponseModelKind =
  (typeof PendingSubscriptionSwitchResponseModelKind)[keyof typeof PendingSubscriptionSwitchResponseModelKind];

export const pendingSubscriptionSwitchResponseModelKind: core.serialization.Schema<
  any,
  PendingSubscriptionSwitchResponseModelKind
> = core.serialization.stringLiteral('change');
