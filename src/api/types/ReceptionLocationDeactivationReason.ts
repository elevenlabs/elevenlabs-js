import * as core from '../../core';

export const ReceptionLocationDeactivationReason = {
  TierDowngrade: 'tier_downgrade',
  User: 'user',
} as const;

export type ReceptionLocationDeactivationReason =
  (typeof ReceptionLocationDeactivationReason)[keyof typeof ReceptionLocationDeactivationReason];

export const receptionLocationDeactivationReason: core.serialization.Schema<
  any,
  ReceptionLocationDeactivationReason
> = core.serialization.enum_(['tier_downgrade', 'user']);
