import * as core from '../../core';

export const GetClientOrdersParamsSmbToolType = {
  GetClientOrders: 'get_client_orders',
} as const;

export type GetClientOrdersParamsSmbToolType =
  (typeof GetClientOrdersParamsSmbToolType)[keyof typeof GetClientOrdersParamsSmbToolType];

export const getClientOrdersParamsSmbToolType: core.serialization.Schema<
  any,
  GetClientOrdersParamsSmbToolType
> = core.serialization.stringLiteral('get_client_orders');
