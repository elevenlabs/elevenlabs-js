import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listLocationsParamsRequest,
  listLocationsParamsResponse,
} from '../../api/types/ListLocationsParams';
import type { ListLocationsParamsSmbToolType } from './ListLocationsParamsSmbToolType';

export const ListLocationsParams: core.serialization.Schema<
  ListLocationsParams.Raw,
  ElevenLabs.ListLocationsParams
> = listLocationsParamsResponse;

export declare namespace ListLocationsParams {
  export interface Raw {
    smb_tool_type?: ListLocationsParamsSmbToolType.Raw | null;
  }
}
