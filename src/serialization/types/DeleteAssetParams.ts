import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteAssetParamsRequest,
  deleteAssetParamsResponse,
} from '../../api/types/DeleteAssetParams';
import type { DeleteAssetParamsSmbToolType } from './DeleteAssetParamsSmbToolType';

export const DeleteAssetParams: core.serialization.Schema<
  DeleteAssetParams.Raw,
  ElevenLabs.DeleteAssetParams
> = deleteAssetParamsResponse;

export declare namespace DeleteAssetParams {
  export interface Raw {
    smb_tool_type?: DeleteAssetParamsSmbToolType.Raw | null;
  }
}
