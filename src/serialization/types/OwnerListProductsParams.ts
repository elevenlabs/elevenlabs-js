import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ownerListProductsParamsRequest,
  ownerListProductsParamsResponse,
} from '../../api/types/OwnerListProductsParams';
import type { OwnerListProductsParamsSmbToolType } from './OwnerListProductsParamsSmbToolType';

export const OwnerListProductsParams: core.serialization.Schema<
  OwnerListProductsParams.Raw,
  ElevenLabs.OwnerListProductsParams
> = ownerListProductsParamsResponse;

export declare namespace OwnerListProductsParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: OwnerListProductsParamsSmbToolType.Raw | null;
  }
}
