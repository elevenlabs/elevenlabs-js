import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createClientInteractionParamsSmbToolType } from '../../api/types/CreateClientInteractionParamsSmbToolType';

export const CreateClientInteractionParamsSmbToolType: core.serialization.Schema<
  CreateClientInteractionParamsSmbToolType.Raw,
  ElevenLabs.CreateClientInteractionParamsSmbToolType
> = createClientInteractionParamsSmbToolType;

export declare namespace CreateClientInteractionParamsSmbToolType {
  export type Raw = 'create_client_interaction';
}
