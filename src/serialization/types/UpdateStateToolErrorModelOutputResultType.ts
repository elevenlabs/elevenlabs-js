import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolErrorModelOutputResultType } from '../../api/types/UpdateStateToolErrorModelOutputResultType';

export const UpdateStateToolErrorModelOutputResultType: core.serialization.Schema<
  UpdateStateToolErrorModelOutputResultType.Raw,
  ElevenLabs.UpdateStateToolErrorModelOutputResultType
> = updateStateToolErrorModelOutputResultType;

export declare namespace UpdateStateToolErrorModelOutputResultType {
  export type Raw = 'update_state_error';
}
