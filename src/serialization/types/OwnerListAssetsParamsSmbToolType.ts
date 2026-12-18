import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ownerListAssetsParamsSmbToolType } from '../../api/types/OwnerListAssetsParamsSmbToolType';

export const OwnerListAssetsParamsSmbToolType: core.serialization.Schema<
  OwnerListAssetsParamsSmbToolType.Raw,
  ElevenLabs.OwnerListAssetsParamsSmbToolType
> = ownerListAssetsParamsSmbToolType;

export declare namespace OwnerListAssetsParamsSmbToolType {
  export type Raw = 'owner_list_assets';
}
