import * as core from '../../core';

export const GetClientByPhoneParamsSmbToolType = {
  GetClientByPhone: 'get_client_by_phone',
} as const;

export type GetClientByPhoneParamsSmbToolType =
  (typeof GetClientByPhoneParamsSmbToolType)[keyof typeof GetClientByPhoneParamsSmbToolType];

export const getClientByPhoneParamsSmbToolType: core.serialization.Schema<
  any,
  GetClientByPhoneParamsSmbToolType
> = core.serialization.stringLiteral('get_client_by_phone');
