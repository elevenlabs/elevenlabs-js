import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStaffParamsSmbToolType } from '../../api/types/UpdateStaffParamsSmbToolType';

export const UpdateStaffParamsSmbToolType: core.serialization.Schema<
  UpdateStaffParamsSmbToolType.Raw,
  ElevenLabs.UpdateStaffParamsSmbToolType
> = updateStaffParamsSmbToolType;

export declare namespace UpdateStaffParamsSmbToolType {
  export type Raw = 'update_staff';
}
