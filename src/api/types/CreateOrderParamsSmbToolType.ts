import * as core from '../../core';

export const CreateOrderParamsSmbToolType = {
  CreateOrder: 'create_order',
} as const;

export type CreateOrderParamsSmbToolType =
  (typeof CreateOrderParamsSmbToolType)[keyof typeof CreateOrderParamsSmbToolType];

export const createOrderParamsSmbToolType: core.serialization.Schema<
  any,
  CreateOrderParamsSmbToolType
> = core.serialization.stringLiteral('create_order');
