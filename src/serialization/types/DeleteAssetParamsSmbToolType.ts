import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteAssetParamsSmbToolType } from '../../api/types/DeleteAssetParamsSmbToolType';

export const DeleteAssetParamsSmbToolType: core.serialization.Schema<
  DeleteAssetParamsSmbToolType.Raw,
  ElevenLabs.DeleteAssetParamsSmbToolType
> = deleteAssetParamsSmbToolType;

export declare namespace DeleteAssetParamsSmbToolType {
  export type Raw = 'delete_asset';
}
