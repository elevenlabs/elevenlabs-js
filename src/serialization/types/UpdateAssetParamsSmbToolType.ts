import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateAssetParamsSmbToolType } from '../../api/types/UpdateAssetParamsSmbToolType';

export const UpdateAssetParamsSmbToolType: core.serialization.Schema<
  UpdateAssetParamsSmbToolType.Raw,
  ElevenLabs.UpdateAssetParamsSmbToolType
> = updateAssetParamsSmbToolType;

export declare namespace UpdateAssetParamsSmbToolType {
  export type Raw = 'update_asset';
}
