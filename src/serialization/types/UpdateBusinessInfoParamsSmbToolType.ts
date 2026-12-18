import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateBusinessInfoParamsSmbToolType } from '../../api/types/UpdateBusinessInfoParamsSmbToolType';

export const UpdateBusinessInfoParamsSmbToolType: core.serialization.Schema<
  UpdateBusinessInfoParamsSmbToolType.Raw,
  ElevenLabs.UpdateBusinessInfoParamsSmbToolType
> = updateBusinessInfoParamsSmbToolType;

export declare namespace UpdateBusinessInfoParamsSmbToolType {
  export type Raw = 'update_business_info';
}
