import * as core from '../../core';

export const MaxCreditLimitExtension21 = {
  Unlimited: 'unlimited',
} as const;

export type MaxCreditLimitExtension21 =
  (typeof MaxCreditLimitExtension21)[keyof typeof MaxCreditLimitExtension21];

export const maxCreditLimitExtension21: core.serialization.Schema<any, MaxCreditLimitExtension21> =
  core.serialization.stringLiteral('unlimited');
