import * as core from '../../core';

export const MaxCreditLimitExtension22 = {
  Unlimited: 'unlimited',
} as const;

export type MaxCreditLimitExtension22 =
  (typeof MaxCreditLimitExtension22)[keyof typeof MaxCreditLimitExtension22];

export const maxCreditLimitExtension22: core.serialization.Schema<any, MaxCreditLimitExtension22> =
  core.serialization.stringLiteral('unlimited');
