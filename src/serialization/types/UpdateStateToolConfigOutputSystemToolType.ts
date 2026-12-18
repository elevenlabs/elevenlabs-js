import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolConfigOutputSystemToolType } from '../../api/types/UpdateStateToolConfigOutputSystemToolType';

export const UpdateStateToolConfigOutputSystemToolType: core.serialization.Schema<
  UpdateStateToolConfigOutputSystemToolType.Raw,
  ElevenLabs.UpdateStateToolConfigOutputSystemToolType
> = updateStateToolConfigOutputSystemToolType;

export declare namespace UpdateStateToolConfigOutputSystemToolType {
  export type Raw = 'update_state';
}
