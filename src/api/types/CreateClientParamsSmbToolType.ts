import * as core from '../../core';

export const CreateClientParamsSmbToolType = {
  CreateClient: 'create_client',
} as const;

export type CreateClientParamsSmbToolType =
  (typeof CreateClientParamsSmbToolType)[keyof typeof CreateClientParamsSmbToolType];

export const createClientParamsSmbToolType: core.serialization.Schema<
  any,
  CreateClientParamsSmbToolType
> = core.serialization.stringLiteral('create_client');
