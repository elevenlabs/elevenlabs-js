import * as core from '../../core';

export const ReceptionPhoneAssignmentDeactivationReason = {
  TierDowngrade: 'tier_downgrade',
  NoEntitlement: 'no_entitlement',
  User: 'user',
} as const;

export type ReceptionPhoneAssignmentDeactivationReason =
  (typeof ReceptionPhoneAssignmentDeactivationReason)[keyof typeof ReceptionPhoneAssignmentDeactivationReason];

export const receptionPhoneAssignmentDeactivationReason: core.serialization.Schema<
  any,
  ReceptionPhoneAssignmentDeactivationReason
> = core.serialization.enum_(['tier_downgrade', 'no_entitlement', 'user']);
