import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  stateUpdateOutputRequest,
  stateUpdateOutputResponse,
} from '../../api/types/StateUpdateOutput';
import type { AstNodeOutput } from './AstNodeOutput';
import type { StateUpdateOutputType } from './StateUpdateOutputType';

export const StateUpdateOutput: core.serialization.Schema<
  StateUpdateOutput.Raw,
  ElevenLabs.StateUpdateOutput
> = stateUpdateOutputResponse;

export declare namespace StateUpdateOutput {
  export interface Raw {
    type: StateUpdateOutputType.Raw;
    variable_name: string;
    expression: AstNodeOutput.Raw;
    required: boolean;
  }
}
