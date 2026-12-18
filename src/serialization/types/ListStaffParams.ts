import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listStaffParamsRequest, listStaffParamsResponse } from '../../api/types/ListStaffParams';
import type { ListStaffParamsSmbToolType } from './ListStaffParamsSmbToolType';

export const ListStaffParams: core.serialization.Schema<
  ListStaffParams.Raw,
  ElevenLabs.ListStaffParams
> = listStaffParamsResponse;

export declare namespace ListStaffParams {
  export interface Raw {
    list_kwargs?: Record<string, unknown> | null;
    smb_tool_type?: ListStaffParamsSmbToolType.Raw | null;
  }
}
