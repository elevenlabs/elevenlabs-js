import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createAssetParamsRequest,
  createAssetParamsResponse,
} from '../../api/types/CreateAssetParams';
import type { CreateAssetParamsSmbToolType } from './CreateAssetParamsSmbToolType';

export const CreateAssetParams: core.serialization.Schema<
  CreateAssetParams.Raw,
  ElevenLabs.CreateAssetParams
> = createAssetParamsResponse;

export declare namespace CreateAssetParams {
  export interface Raw {
    smb_tool_type?: CreateAssetParamsSmbToolType.Raw | null;
    per_resource_timezones?: boolean | null;
  }
}
