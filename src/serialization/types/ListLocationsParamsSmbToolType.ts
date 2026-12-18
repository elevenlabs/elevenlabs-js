import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listLocationsParamsSmbToolType } from '../../api/types/ListLocationsParamsSmbToolType';

export const ListLocationsParamsSmbToolType: core.serialization.Schema<
  ListLocationsParamsSmbToolType.Raw,
  ElevenLabs.ListLocationsParamsSmbToolType
> = listLocationsParamsSmbToolType;

export declare namespace ListLocationsParamsSmbToolType {
  export type Raw = 'list_locations';
}
