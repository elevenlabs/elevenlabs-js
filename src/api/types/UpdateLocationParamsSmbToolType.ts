import * as core from '../../core';

export const UpdateLocationParamsSmbToolType = {
  UpdateLocation: 'update_location',
} as const;

export type UpdateLocationParamsSmbToolType =
  (typeof UpdateLocationParamsSmbToolType)[keyof typeof UpdateLocationParamsSmbToolType];

export const updateLocationParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateLocationParamsSmbToolType
> = core.serialization.stringLiteral('update_location');
