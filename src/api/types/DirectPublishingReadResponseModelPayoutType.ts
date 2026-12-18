import * as core from '../../core';

export const DirectPublishingReadResponseModelPayoutType = {
  None: 'none',
  EngagementBased: 'engagement_based',
  FixedPayout: 'fixed_payout',
} as const;

export type DirectPublishingReadResponseModelPayoutType =
  (typeof DirectPublishingReadResponseModelPayoutType)[keyof typeof DirectPublishingReadResponseModelPayoutType];

export const directPublishingReadResponseModelPayoutType: core.serialization.Schema<
  any,
  DirectPublishingReadResponseModelPayoutType
> = core.serialization.enum_(['none', 'engagement_based', 'fixed_payout']);
