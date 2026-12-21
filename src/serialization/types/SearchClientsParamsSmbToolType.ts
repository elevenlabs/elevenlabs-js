import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { searchClientsParamsSmbToolType } from '../../api/types/SearchClientsParamsSmbToolType';

export const SearchClientsParamsSmbToolType: core.serialization.Schema<
  SearchClientsParamsSmbToolType.Raw,
  ElevenLabs.SearchClientsParamsSmbToolType
> = searchClientsParamsSmbToolType;

export declare namespace SearchClientsParamsSmbToolType {
  export type Raw = 'search_clients';
}
