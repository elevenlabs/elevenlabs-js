import * as core from '../../core';

export const DeleteServiceParamsSmbToolType = {
  DeleteService: 'delete_service',
} as const;

export type DeleteServiceParamsSmbToolType =
  (typeof DeleteServiceParamsSmbToolType)[keyof typeof DeleteServiceParamsSmbToolType];

export const deleteServiceParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteServiceParamsSmbToolType
> = core.serialization.stringLiteral('delete_service');
