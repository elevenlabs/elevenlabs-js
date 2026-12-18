import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getWorkspacePlanParamsSmbToolType } from '../../api/types/GetWorkspacePlanParamsSmbToolType';

export const GetWorkspacePlanParamsSmbToolType: core.serialization.Schema<
  GetWorkspacePlanParamsSmbToolType.Raw,
  ElevenLabs.GetWorkspacePlanParamsSmbToolType
> = getWorkspacePlanParamsSmbToolType;

export declare namespace GetWorkspacePlanParamsSmbToolType {
  export type Raw = 'get_workspace_plan';
}
