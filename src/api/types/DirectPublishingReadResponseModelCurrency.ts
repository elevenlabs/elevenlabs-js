import * as core from '../../core';

export const DirectPublishingReadResponseModelCurrency = {
  Usd: 'usd',
} as const;

export type DirectPublishingReadResponseModelCurrency =
  (typeof DirectPublishingReadResponseModelCurrency)[keyof typeof DirectPublishingReadResponseModelCurrency];

export const directPublishingReadResponseModelCurrency: core.serialization.Schema<
  any,
  DirectPublishingReadResponseModelCurrency
> = core.serialization.stringLiteral('usd');
