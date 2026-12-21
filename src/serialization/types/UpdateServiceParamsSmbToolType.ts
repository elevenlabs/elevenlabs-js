import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateServiceParamsSmbToolType } from '../../api/types/UpdateServiceParamsSmbToolType';

export const UpdateServiceParamsSmbToolType: core.serialization.Schema<
  UpdateServiceParamsSmbToolType.Raw,
  ElevenLabs.UpdateServiceParamsSmbToolType
> = updateServiceParamsSmbToolType;

export declare namespace UpdateServiceParamsSmbToolType {
  export type Raw = 'update_service';
}
