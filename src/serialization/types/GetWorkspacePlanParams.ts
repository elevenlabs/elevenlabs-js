import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getWorkspacePlanParamsRequest,
  getWorkspacePlanParamsResponse,
} from '../../api/types/GetWorkspacePlanParams';
import type { GetWorkspacePlanParamsSmbToolType } from './GetWorkspacePlanParamsSmbToolType';

export const GetWorkspacePlanParams: core.serialization.Schema<
  GetWorkspacePlanParams.Raw,
  ElevenLabs.GetWorkspacePlanParams
> = getWorkspacePlanParamsResponse;

export declare namespace GetWorkspacePlanParams {
  export interface Raw {
    smb_tool_type?: GetWorkspacePlanParamsSmbToolType.Raw | null;
  }
}
