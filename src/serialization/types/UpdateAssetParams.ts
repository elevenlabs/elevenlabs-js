import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateAssetParamsRequest,
  updateAssetParamsResponse,
} from '../../api/types/UpdateAssetParams';
import type { UpdateAssetParamsSmbToolType } from './UpdateAssetParamsSmbToolType';

export const UpdateAssetParams: core.serialization.Schema<
  UpdateAssetParams.Raw,
  ElevenLabs.UpdateAssetParams
> = updateAssetParamsResponse;

export declare namespace UpdateAssetParams {
  export interface Raw {
    smb_tool_type?: UpdateAssetParamsSmbToolType.Raw | null;
    per_resource_timezones?: boolean | null;
  }
}
