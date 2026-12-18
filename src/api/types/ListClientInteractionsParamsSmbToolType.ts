import * as core from '../../core';

export const ListClientInteractionsParamsSmbToolType = {
  ListClientInteractions: 'list_client_interactions',
} as const;

export type ListClientInteractionsParamsSmbToolType =
  (typeof ListClientInteractionsParamsSmbToolType)[keyof typeof ListClientInteractionsParamsSmbToolType];

export const listClientInteractionsParamsSmbToolType: core.serialization.Schema<
  any,
  ListClientInteractionsParamsSmbToolType
> = core.serialization.stringLiteral('list_client_interactions');
