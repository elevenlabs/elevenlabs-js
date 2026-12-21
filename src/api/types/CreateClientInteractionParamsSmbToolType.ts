import * as core from '../../core';

export const CreateClientInteractionParamsSmbToolType = {
  CreateClientInteraction: 'create_client_interaction',
} as const;

export type CreateClientInteractionParamsSmbToolType =
  (typeof CreateClientInteractionParamsSmbToolType)[keyof typeof CreateClientInteractionParamsSmbToolType];

export const createClientInteractionParamsSmbToolType: core.serialization.Schema<
  any,
  CreateClientInteractionParamsSmbToolType
> = core.serialization.stringLiteral('create_client_interaction');
