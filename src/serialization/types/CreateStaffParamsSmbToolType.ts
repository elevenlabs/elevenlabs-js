import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createStaffParamsSmbToolType } from '../../api/types/CreateStaffParamsSmbToolType';

export const CreateStaffParamsSmbToolType: core.serialization.Schema<
  CreateStaffParamsSmbToolType.Raw,
  ElevenLabs.CreateStaffParamsSmbToolType
> = createStaffParamsSmbToolType;

export declare namespace CreateStaffParamsSmbToolType {
  export type Raw = 'create_staff';
}
