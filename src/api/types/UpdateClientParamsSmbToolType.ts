import * as core from '../../core';

export const UpdateClientParamsSmbToolType = {
  UpdateClient: 'update_client',
} as const;

export type UpdateClientParamsSmbToolType =
  (typeof UpdateClientParamsSmbToolType)[keyof typeof UpdateClientParamsSmbToolType];

export const updateClientParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateClientParamsSmbToolType
> = core.serialization.stringLiteral('update_client');
