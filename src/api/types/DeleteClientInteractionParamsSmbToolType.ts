import * as core from '../../core';

export const DeleteClientInteractionParamsSmbToolType = {
  DeleteClientInteraction: 'delete_client_interaction',
} as const;

export type DeleteClientInteractionParamsSmbToolType =
  (typeof DeleteClientInteractionParamsSmbToolType)[keyof typeof DeleteClientInteractionParamsSmbToolType];

export const deleteClientInteractionParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteClientInteractionParamsSmbToolType
> = core.serialization.stringLiteral('delete_client_interaction');
