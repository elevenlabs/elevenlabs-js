import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astNotEqualsOperatorNodeOutputRequest,
  astNotEqualsOperatorNodeOutputResponse,
} from '../../api/types/AstNotEqualsOperatorNodeOutput';
import type { AstNodeOutput } from './AstNodeOutput';
import type { AstNotEqualsOperatorNodeOutputType } from './AstNotEqualsOperatorNodeOutputType';

export const AstNotEqualsOperatorNodeOutput: core.serialization.Schema<
  AstNotEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstNotEqualsOperatorNodeOutput
> = astNotEqualsOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstNotEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstNotEqualsOperatorNodeOutput
>;

export declare namespace AstNotEqualsOperatorNodeOutput {
  export interface Raw {
    type: AstNotEqualsOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
