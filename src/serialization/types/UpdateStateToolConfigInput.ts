import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateStateToolConfigInputRequest,
  updateStateToolConfigInputResponse,
} from '../../api/types/UpdateStateToolConfigInput';
import type { StateUpdateInput } from './StateUpdateInput';

export const UpdateStateToolConfigInput: core.serialization.Schema<
  UpdateStateToolConfigInput.Raw,
  ElevenLabs.UpdateStateToolConfigInput
> = updateStateToolConfigInputResponse;

export declare namespace UpdateStateToolConfigInput {
  export interface Raw {
    updates: StateUpdateInput.Raw[];
  }
}
