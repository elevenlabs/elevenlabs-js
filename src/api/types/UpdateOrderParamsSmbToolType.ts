import * as core from '../../core';

export const UpdateOrderParamsSmbToolType = {
  UpdateOrder: 'update_order',
} as const;

export type UpdateOrderParamsSmbToolType =
  (typeof UpdateOrderParamsSmbToolType)[keyof typeof UpdateOrderParamsSmbToolType];

export const updateOrderParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateOrderParamsSmbToolType
> = core.serialization.stringLiteral('update_order');
