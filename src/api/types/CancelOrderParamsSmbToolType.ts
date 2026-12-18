import * as core from '../../core';

export const CancelOrderParamsSmbToolType = {
  CancelOrder: 'cancel_order',
} as const;

export type CancelOrderParamsSmbToolType =
  (typeof CancelOrderParamsSmbToolType)[keyof typeof CancelOrderParamsSmbToolType];

export const cancelOrderParamsSmbToolType: core.serialization.Schema<
  any,
  CancelOrderParamsSmbToolType
> = core.serialization.stringLiteral('cancel_order');
