import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ownerListStaffParamsSmbToolType } from '../../api/types/OwnerListStaffParamsSmbToolType';

export const OwnerListStaffParamsSmbToolType: core.serialization.Schema<
  OwnerListStaffParamsSmbToolType.Raw,
  ElevenLabs.OwnerListStaffParamsSmbToolType
> = ownerListStaffParamsSmbToolType;

export declare namespace OwnerListStaffParamsSmbToolType {
  export type Raw = 'owner_list_staff';
}
