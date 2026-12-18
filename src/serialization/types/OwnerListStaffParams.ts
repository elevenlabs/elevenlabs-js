import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ownerListStaffParamsRequest,
  ownerListStaffParamsResponse,
} from '../../api/types/OwnerListStaffParams';
import type { OwnerListStaffParamsSmbToolType } from './OwnerListStaffParamsSmbToolType';

export const OwnerListStaffParams: core.serialization.Schema<
  OwnerListStaffParams.Raw,
  ElevenLabs.OwnerListStaffParams
> = ownerListStaffParamsResponse;

export declare namespace OwnerListStaffParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: OwnerListStaffParamsSmbToolType.Raw | null;
  }
}
