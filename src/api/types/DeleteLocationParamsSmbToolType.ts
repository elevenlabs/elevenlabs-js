import * as core from '../../core';

export const DeleteLocationParamsSmbToolType = {
  DeleteLocation: 'delete_location',
} as const;

export type DeleteLocationParamsSmbToolType =
  (typeof DeleteLocationParamsSmbToolType)[keyof typeof DeleteLocationParamsSmbToolType];

export const deleteLocationParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteLocationParamsSmbToolType
> = core.serialization.stringLiteral('delete_location');
