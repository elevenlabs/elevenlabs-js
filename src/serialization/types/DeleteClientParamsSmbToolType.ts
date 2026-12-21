import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteClientParamsSmbToolType } from '../../api/types/DeleteClientParamsSmbToolType';

export const DeleteClientParamsSmbToolType: core.serialization.Schema<
  DeleteClientParamsSmbToolType.Raw,
  ElevenLabs.DeleteClientParamsSmbToolType
> = deleteClientParamsSmbToolType;

export declare namespace DeleteClientParamsSmbToolType {
  export type Raw = 'delete_client';
}
