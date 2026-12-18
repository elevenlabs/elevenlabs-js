import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { updateStateToolSuccessModelOutputResultType } from '../../api/types/UpdateStateToolSuccessModelOutputResultType';

export const UpdateStateToolSuccessModelOutputResultType: core.serialization.Schema<
  UpdateStateToolSuccessModelOutputResultType.Raw,
  ElevenLabs.UpdateStateToolSuccessModelOutputResultType
> = updateStateToolSuccessModelOutputResultType;

export declare namespace UpdateStateToolSuccessModelOutputResultType {
  export type Raw = 'update_state_success';
}
