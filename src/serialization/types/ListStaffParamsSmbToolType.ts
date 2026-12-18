import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listStaffParamsSmbToolType } from '../../api/types/ListStaffParamsSmbToolType';

export const ListStaffParamsSmbToolType: core.serialization.Schema<
  ListStaffParamsSmbToolType.Raw,
  ElevenLabs.ListStaffParamsSmbToolType
> = listStaffParamsSmbToolType;

export declare namespace ListStaffParamsSmbToolType {
  export type Raw = 'list_staff';
}
