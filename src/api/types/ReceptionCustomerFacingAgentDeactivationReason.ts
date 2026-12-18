import * as core from '../../core';

export const ReceptionCustomerFacingAgentDeactivationReason = {
  TierDowngrade: 'tier_downgrade',
  User: 'user',
} as const;

export type ReceptionCustomerFacingAgentDeactivationReason =
  (typeof ReceptionCustomerFacingAgentDeactivationReason)[keyof typeof ReceptionCustomerFacingAgentDeactivationReason];

export const receptionCustomerFacingAgentDeactivationReason: core.serialization.Schema<
  any,
  ReceptionCustomerFacingAgentDeactivationReason
> = core.serialization.enum_(['tier_downgrade', 'user']);
