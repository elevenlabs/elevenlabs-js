import * as core from '../../core';

export const UpdateBusinessInfoParamsSmbToolType = {
  UpdateBusinessInfo: 'update_business_info',
} as const;

export type UpdateBusinessInfoParamsSmbToolType =
  (typeof UpdateBusinessInfoParamsSmbToolType)[keyof typeof UpdateBusinessInfoParamsSmbToolType];

export const updateBusinessInfoParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateBusinessInfoParamsSmbToolType
> = core.serialization.stringLiteral('update_business_info');
