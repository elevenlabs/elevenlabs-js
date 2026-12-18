import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ownerListLocationsParamsSmbToolType } from '../../api/types/OwnerListLocationsParamsSmbToolType';

export const OwnerListLocationsParamsSmbToolType: core.serialization.Schema<
  OwnerListLocationsParamsSmbToolType.Raw,
  ElevenLabs.OwnerListLocationsParamsSmbToolType
> = ownerListLocationsParamsSmbToolType;

export declare namespace OwnerListLocationsParamsSmbToolType {
  export type Raw = 'owner_list_locations';
}
