import * as core from '../../core';

export const DirectPublishingReadResponseModelTargetAudience = {
  Children: 'children',
  YoungAdult: 'young adult',
  Adult: 'adult',
  AllAges: 'all ages',
} as const;

export type DirectPublishingReadResponseModelTargetAudience =
  (typeof DirectPublishingReadResponseModelTargetAudience)[keyof typeof DirectPublishingReadResponseModelTargetAudience];

export const directPublishingReadResponseModelTargetAudience: core.serialization.Schema<
  any,
  DirectPublishingReadResponseModelTargetAudience
> = core.serialization.enum_(['children', 'young adult', 'adult', 'all ages']);
