import * as core from '../../core';

export const ListClientsParamsSmbToolType = {
  ListClients: 'list_clients',
} as const;

export type ListClientsParamsSmbToolType =
  (typeof ListClientsParamsSmbToolType)[keyof typeof ListClientsParamsSmbToolType];

export const listClientsParamsSmbToolType: core.serialization.Schema<
  any,
  ListClientsParamsSmbToolType
> = core.serialization.stringLiteral('list_clients');
