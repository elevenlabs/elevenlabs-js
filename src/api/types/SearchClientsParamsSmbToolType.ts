import * as core from '../../core';

export const SearchClientsParamsSmbToolType = {
  SearchClients: 'search_clients',
} as const;

export type SearchClientsParamsSmbToolType =
  (typeof SearchClientsParamsSmbToolType)[keyof typeof SearchClientsParamsSmbToolType];

export const searchClientsParamsSmbToolType: core.serialization.Schema<
  any,
  SearchClientsParamsSmbToolType
> = core.serialization.stringLiteral('search_clients');
