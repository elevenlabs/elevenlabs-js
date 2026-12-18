import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  stateUpdateInputRequest,
  stateUpdateInputResponse,
} from '../../api/types/StateUpdateInput';
import type { AstNodeInput } from './AstNodeInput';
import type { StateUpdateInputType } from './StateUpdateInputType';

export const StateUpdateInput: core.serialization.Schema<
  StateUpdateInput.Raw,
  ElevenLabs.StateUpdateInput
> = stateUpdateInputResponse;

export declare namespace StateUpdateInput {
  export interface Raw {
    type?: StateUpdateInputType.Raw | null;
    variable_name: string;
    expression: AstNodeInput.Raw;
    required?: boolean | null;
  }
}
