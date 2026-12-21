import * as core from '../../core';

export const DeleteClientParamsSmbToolType = {
  DeleteClient: 'delete_client',
} as const;

export type DeleteClientParamsSmbToolType =
  (typeof DeleteClientParamsSmbToolType)[keyof typeof DeleteClientParamsSmbToolType];

export const deleteClientParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteClientParamsSmbToolType
> = core.serialization.stringLiteral('delete_client');
