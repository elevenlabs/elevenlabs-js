import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  searchClientsParamsRequest,
  searchClientsParamsResponse,
} from '../../api/types/SearchClientsParams';
import type { SearchClientsParamsSmbToolType } from './SearchClientsParamsSmbToolType';

export const SearchClientsParams: core.serialization.Schema<
  SearchClientsParams.Raw,
  ElevenLabs.SearchClientsParams
> = searchClientsParamsResponse;

export declare namespace SearchClientsParams {
  export interface Raw {
    smb_tool_type?: SearchClientsParamsSmbToolType.Raw | null;
  }
}
