import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astConditionalOperatorNodeInputRequest,
  astConditionalOperatorNodeInputResponse,
} from '../../api/types/AstConditionalOperatorNodeInput';
import type { AstNodeInput } from './AstNodeInput';

export const AstConditionalOperatorNodeInput: core.serialization.Schema<
  AstConditionalOperatorNodeInput.Raw,
  ElevenLabs.AstConditionalOperatorNodeInput
> = astConditionalOperatorNodeInputResponse;

export declare namespace AstConditionalOperatorNodeInput {
  export interface Raw {
    condition: AstNodeInput.Raw;
    trueExpression: AstNodeInput.Raw;
    falseExpression: AstNodeInput.Raw;
  }
}
