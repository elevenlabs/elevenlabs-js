import * as core from '../../../../../../core';

export const UsageLimit2 = {
  Unlimited: 'unlimited',
} as const;

export type UsageLimit2 = (typeof UsageLimit2)[keyof typeof UsageLimit2];

export const usageLimit2: core.serialization.Schema<any, UsageLimit2> =
  core.serialization.stringLiteral('unlimited');
