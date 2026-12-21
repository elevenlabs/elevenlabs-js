import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listProductsParamsRequest,
  listProductsParamsResponse,
} from '../../api/types/ListProductsParams';
import type { ListProductsParamsSmbToolType } from './ListProductsParamsSmbToolType';

export const ListProductsParams: core.serialization.Schema<
  ListProductsParams.Raw,
  ElevenLabs.ListProductsParams
> = listProductsParamsResponse;

export declare namespace ListProductsParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: ListProductsParamsSmbToolType.Raw | null;
  }
}
