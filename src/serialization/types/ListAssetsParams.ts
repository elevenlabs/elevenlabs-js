import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listAssetsParamsRequest,
  listAssetsParamsResponse,
} from '../../api/types/ListAssetsParams';
import type { ListAssetsParamsSmbToolType } from './ListAssetsParamsSmbToolType';

export const ListAssetsParams: core.serialization.Schema<
  ListAssetsParams.Raw,
  ElevenLabs.ListAssetsParams
> = listAssetsParamsResponse;

export declare namespace ListAssetsParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: ListAssetsParamsSmbToolType.Raw | null;
  }
}
