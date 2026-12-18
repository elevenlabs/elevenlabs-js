import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listAssetsParamsSmbToolType } from '../../api/types/ListAssetsParamsSmbToolType';

export const ListAssetsParamsSmbToolType: core.serialization.Schema<
  ListAssetsParamsSmbToolType.Raw,
  ElevenLabs.ListAssetsParamsSmbToolType
> = listAssetsParamsSmbToolType;

export declare namespace ListAssetsParamsSmbToolType {
  export type Raw = 'list_assets';
}
