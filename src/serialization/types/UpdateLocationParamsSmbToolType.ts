import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateLocationParamsSmbToolType } from '../../api/types/UpdateLocationParamsSmbToolType';

export const UpdateLocationParamsSmbToolType: core.serialization.Schema<
  UpdateLocationParamsSmbToolType.Raw,
  ElevenLabs.UpdateLocationParamsSmbToolType
> = updateLocationParamsSmbToolType;

export declare namespace UpdateLocationParamsSmbToolType {
  export type Raw = 'update_location';
}
