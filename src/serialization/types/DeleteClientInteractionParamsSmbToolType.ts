import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { deleteClientInteractionParamsSmbToolType } from '../../api/types/DeleteClientInteractionParamsSmbToolType';

export const DeleteClientInteractionParamsSmbToolType: core.serialization.Schema<
  DeleteClientInteractionParamsSmbToolType.Raw,
  ElevenLabs.DeleteClientInteractionParamsSmbToolType
> = deleteClientInteractionParamsSmbToolType;

export declare namespace DeleteClientInteractionParamsSmbToolType {
  export type Raw = 'delete_client_interaction';
}
