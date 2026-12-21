import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ownerListServicesParamsRequest,
  ownerListServicesParamsResponse,
} from '../../api/types/OwnerListServicesParams';
import type { OwnerListServicesParamsSmbToolType } from './OwnerListServicesParamsSmbToolType';

export const OwnerListServicesParams: core.serialization.Schema<
  OwnerListServicesParams.Raw,
  ElevenLabs.OwnerListServicesParams
> = ownerListServicesParamsResponse;

export declare namespace OwnerListServicesParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: OwnerListServicesParamsSmbToolType.Raw | null;
  }
}
