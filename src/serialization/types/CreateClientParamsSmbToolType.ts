import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createClientParamsSmbToolType } from '../../api/types/CreateClientParamsSmbToolType';

export const CreateClientParamsSmbToolType: core.serialization.Schema<
  CreateClientParamsSmbToolType.Raw,
  ElevenLabs.CreateClientParamsSmbToolType
> = createClientParamsSmbToolType;

export declare namespace CreateClientParamsSmbToolType {
  export type Raw = 'create_client';
}
