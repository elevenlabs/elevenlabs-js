import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astMultiplicationOperatorNodeOutputRequest,
  astMultiplicationOperatorNodeOutputResponse,
} from '../../api/types/AstMultiplicationOperatorNodeOutput';
import type { AstMultiplicationOperatorNodeOutputType } from './AstMultiplicationOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstMultiplicationOperatorNodeOutput: core.serialization.Schema<
  AstMultiplicationOperatorNodeOutput.Raw,
  ElevenLabs.AstMultiplicationOperatorNodeOutput
> = astMultiplicationOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstMultiplicationOperatorNodeOutput.Raw,
  ElevenLabs.AstMultiplicationOperatorNodeOutput
>;

export declare namespace AstMultiplicationOperatorNodeOutput {
  export interface Raw {
    type: AstMultiplicationOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
