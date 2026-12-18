import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listNewActivityParamsRequest,
  listNewActivityParamsResponse,
} from '../../api/types/ListNewActivityParams';
import type { ListNewActivityParamsSmbToolType } from './ListNewActivityParamsSmbToolType';

export const ListNewActivityParams: core.serialization.Schema<
  ListNewActivityParams.Raw,
  ElevenLabs.ListNewActivityParams
> = listNewActivityParamsResponse;

export declare namespace ListNewActivityParams {
  export interface Raw {
    smb_tool_type?: ListNewActivityParamsSmbToolType.Raw | null;
  }
}
