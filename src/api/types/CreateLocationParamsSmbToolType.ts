import * as core from '../../core';

export const CreateLocationParamsSmbToolType = {
  CreateLocation: 'create_location',
} as const;

export type CreateLocationParamsSmbToolType =
  (typeof CreateLocationParamsSmbToolType)[keyof typeof CreateLocationParamsSmbToolType];

export const createLocationParamsSmbToolType: core.serialization.Schema<
  any,
  CreateLocationParamsSmbToolType
> = core.serialization.stringLiteral('create_location');
