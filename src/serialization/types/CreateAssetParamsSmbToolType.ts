import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createAssetParamsSmbToolType } from '../../api/types/CreateAssetParamsSmbToolType';

export const CreateAssetParamsSmbToolType: core.serialization.Schema<
  CreateAssetParamsSmbToolType.Raw,
  ElevenLabs.CreateAssetParamsSmbToolType
> = createAssetParamsSmbToolType;

export declare namespace CreateAssetParamsSmbToolType {
  export type Raw = 'create_asset';
}
