import * as core from '../../core';

export const CreateServiceParamsSmbToolType = {
  CreateService: 'create_service',
} as const;

export type CreateServiceParamsSmbToolType =
  (typeof CreateServiceParamsSmbToolType)[keyof typeof CreateServiceParamsSmbToolType];

export const createServiceParamsSmbToolType: core.serialization.Schema<
  any,
  CreateServiceParamsSmbToolType
> = core.serialization.stringLiteral('create_service');
