import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listClientsParamsRequest,
  listClientsParamsResponse,
} from '../../api/types/ListClientsParams';
import type { ListClientsParamsSmbToolType } from './ListClientsParamsSmbToolType';

export const ListClientsParams: core.serialization.Schema<
  ListClientsParams.Raw,
  ElevenLabs.ListClientsParams
> = listClientsParamsResponse;

export declare namespace ListClientsParams {
  export interface Raw {
    smb_tool_type?: ListClientsParamsSmbToolType.Raw | null;
  }
}
