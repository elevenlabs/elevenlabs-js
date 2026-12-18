import * as core from '../../core';

export const GroupUsageLimit2 = {
  Unlimited: 'unlimited',
} as const;

export type GroupUsageLimit2 = (typeof GroupUsageLimit2)[keyof typeof GroupUsageLimit2];

export const groupUsageLimit2: core.serialization.Schema<any, GroupUsageLimit2> =
  core.serialization.stringLiteral('unlimited');
