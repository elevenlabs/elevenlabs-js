import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astSubtractionOperatorNodeOutputRequest,
  astSubtractionOperatorNodeOutputResponse,
} from '../../api/types/AstSubtractionOperatorNodeOutput';
import type { AstNodeOutput } from './AstNodeOutput';
import type { AstSubtractionOperatorNodeOutputType } from './AstSubtractionOperatorNodeOutputType';

export const AstSubtractionOperatorNodeOutput: core.serialization.Schema<
  AstSubtractionOperatorNodeOutput.Raw,
  ElevenLabs.AstSubtractionOperatorNodeOutput
> = astSubtractionOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstSubtractionOperatorNodeOutput.Raw,
  ElevenLabs.AstSubtractionOperatorNodeOutput
>;

export declare namespace AstSubtractionOperatorNodeOutput {
  export interface Raw {
    type: AstSubtractionOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
