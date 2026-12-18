import * as core from '../../core';

export const UpdateServiceParamsSmbToolType = {
  UpdateService: 'update_service',
} as const;

export type UpdateServiceParamsSmbToolType =
  (typeof UpdateServiceParamsSmbToolType)[keyof typeof UpdateServiceParamsSmbToolType];

export const updateServiceParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateServiceParamsSmbToolType
> = core.serialization.stringLiteral('update_service');
