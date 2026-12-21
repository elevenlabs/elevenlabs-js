import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteStaffParamsSmbToolType } from '../../api/types/DeleteStaffParamsSmbToolType';

export const DeleteStaffParamsSmbToolType: core.serialization.Schema<
  DeleteStaffParamsSmbToolType.Raw,
  ElevenLabs.DeleteStaffParamsSmbToolType
> = deleteStaffParamsSmbToolType;

export declare namespace DeleteStaffParamsSmbToolType {
  export type Raw = 'delete_staff';
}
