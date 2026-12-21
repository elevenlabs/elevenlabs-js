import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ownerListAssetsParamsRequest,
  ownerListAssetsParamsResponse,
} from '../../api/types/OwnerListAssetsParams';
import type { OwnerListAssetsParamsSmbToolType } from './OwnerListAssetsParamsSmbToolType';

export const OwnerListAssetsParams: core.serialization.Schema<
  OwnerListAssetsParams.Raw,
  ElevenLabs.OwnerListAssetsParams
> = ownerListAssetsParamsResponse;

export declare namespace OwnerListAssetsParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: OwnerListAssetsParamsSmbToolType.Raw | null;
  }
}
