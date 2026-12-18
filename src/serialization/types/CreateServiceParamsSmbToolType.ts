import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createServiceParamsSmbToolType } from '../../api/types/CreateServiceParamsSmbToolType';

export const CreateServiceParamsSmbToolType: core.serialization.Schema<
  CreateServiceParamsSmbToolType.Raw,
  ElevenLabs.CreateServiceParamsSmbToolType
> = createServiceParamsSmbToolType;

export declare namespace CreateServiceParamsSmbToolType {
  export type Raw = 'create_service';
}
