import * as core from '../../core';

export const ReceptionUsageState = {
  WithinAllowance: 'within_allowance',
  Overage: 'overage',
  Stopped: 'stopped',
} as const;

export type ReceptionUsageState = (typeof ReceptionUsageState)[keyof typeof ReceptionUsageState];

export const receptionUsageState: core.serialization.Schema<any, ReceptionUsageState> =
  core.serialization.enum_(['within_allowance', 'overage', 'stopped']);
