import * as core from '../../core';

export const GroupConcurrencyLimit2 = {
  Unlimited: 'unlimited',
} as const;

export type GroupConcurrencyLimit2 =
  (typeof GroupConcurrencyLimit2)[keyof typeof GroupConcurrencyLimit2];

export const groupConcurrencyLimit2: core.serialization.Schema<any, GroupConcurrencyLimit2> =
  core.serialization.stringLiteral('unlimited');
