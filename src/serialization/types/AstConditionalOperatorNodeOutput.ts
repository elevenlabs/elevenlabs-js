import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astConditionalOperatorNodeOutputRequest,
  astConditionalOperatorNodeOutputResponse,
} from '../../api/types/AstConditionalOperatorNodeOutput';
import type { AstConditionalOperatorNodeOutputType } from './AstConditionalOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstConditionalOperatorNodeOutput: core.serialization.Schema<
  AstConditionalOperatorNodeOutput.Raw,
  ElevenLabs.AstConditionalOperatorNodeOutput
> = astConditionalOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstConditionalOperatorNodeOutput.Raw,
  ElevenLabs.AstConditionalOperatorNodeOutput
>;

export declare namespace AstConditionalOperatorNodeOutput {
  export interface Raw {
    type: AstConditionalOperatorNodeOutputType.Raw;
    condition: AstNodeOutput.Raw;
    trueExpression: AstNodeOutput.Raw;
    falseExpression: AstNodeOutput.Raw;
  }
}
