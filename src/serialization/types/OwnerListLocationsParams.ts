import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ownerListLocationsParamsRequest,
  ownerListLocationsParamsResponse,
} from '../../api/types/OwnerListLocationsParams';
import type { OwnerListLocationsParamsSmbToolType } from './OwnerListLocationsParamsSmbToolType';

export const OwnerListLocationsParams: core.serialization.Schema<
  OwnerListLocationsParams.Raw,
  ElevenLabs.OwnerListLocationsParams
> = ownerListLocationsParamsResponse;

export declare namespace OwnerListLocationsParams {
  export interface Raw {
    smb_tool_type?: OwnerListLocationsParamsSmbToolType.Raw | null;
  }
}
