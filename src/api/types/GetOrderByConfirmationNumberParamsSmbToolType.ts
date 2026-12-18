import * as core from '../../core';

export const GetOrderByConfirmationNumberParamsSmbToolType = {
  GetOrderByConfirmationNumber: 'get_order_by_confirmation_number',
} as const;

export type GetOrderByConfirmationNumberParamsSmbToolType =
  (typeof GetOrderByConfirmationNumberParamsSmbToolType)[keyof typeof GetOrderByConfirmationNumberParamsSmbToolType];

export const getOrderByConfirmationNumberParamsSmbToolType: core.serialization.Schema<
  any,
  GetOrderByConfirmationNumberParamsSmbToolType
> = core.serialization.stringLiteral('get_order_by_confirmation_number');
