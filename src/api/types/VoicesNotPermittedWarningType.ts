import * as core from '../../core';

export const VoicesNotPermittedWarningType = {
  VoicesNotPermitted: 'voices_not_permitted',
} as const;

export type VoicesNotPermittedWarningType =
  (typeof VoicesNotPermittedWarningType)[keyof typeof VoicesNotPermittedWarningType];

export const voicesNotPermittedWarningType: core.serialization.Schema<
  any,
  VoicesNotPermittedWarningType
> = core.serialization.stringLiteral('voices_not_permitted');
