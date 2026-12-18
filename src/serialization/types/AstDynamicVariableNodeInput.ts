import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astDynamicVariableNodeInputRequest,
  astDynamicVariableNodeInputResponse,
} from '../../api/types/AstDynamicVariableNodeInput';

export const AstDynamicVariableNodeInput: core.serialization.Schema<
  AstDynamicVariableNodeInput.Raw,
  ElevenLabs.AstDynamicVariableNodeInput
> = astDynamicVariableNodeInputResponse;

export declare namespace AstDynamicVariableNodeInput {
  export interface Raw {
    name: string;
  }
}
