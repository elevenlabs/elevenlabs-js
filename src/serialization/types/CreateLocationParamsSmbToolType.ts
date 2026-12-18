import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createLocationParamsSmbToolType } from '../../api/types/CreateLocationParamsSmbToolType';

export const CreateLocationParamsSmbToolType: core.serialization.Schema<
  CreateLocationParamsSmbToolType.Raw,
  ElevenLabs.CreateLocationParamsSmbToolType
> = createLocationParamsSmbToolType;

export declare namespace CreateLocationParamsSmbToolType {
  export type Raw = 'create_location';
}
