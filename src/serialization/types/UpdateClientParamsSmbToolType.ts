import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateClientParamsSmbToolType } from '../../api/types/UpdateClientParamsSmbToolType';

export const UpdateClientParamsSmbToolType: core.serialization.Schema<
  UpdateClientParamsSmbToolType.Raw,
  ElevenLabs.UpdateClientParamsSmbToolType
> = updateClientParamsSmbToolType;

export declare namespace UpdateClientParamsSmbToolType {
  export type Raw = 'update_client';
}
