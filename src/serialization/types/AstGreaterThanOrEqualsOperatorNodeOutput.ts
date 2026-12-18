import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astGreaterThanOrEqualsOperatorNodeOutputRequest,
  astGreaterThanOrEqualsOperatorNodeOutputResponse,
} from '../../api/types/AstGreaterThanOrEqualsOperatorNodeOutput';
import type { AstGreaterThanOrEqualsOperatorNodeOutputType } from './AstGreaterThanOrEqualsOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstGreaterThanOrEqualsOperatorNodeOutput: core.serialization.Schema<
  AstGreaterThanOrEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstGreaterThanOrEqualsOperatorNodeOutput
> = astGreaterThanOrEqualsOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstGreaterThanOrEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstGreaterThanOrEqualsOperatorNodeOutput
>;

export declare namespace AstGreaterThanOrEqualsOperatorNodeOutput {
  export interface Raw {
    type: AstGreaterThanOrEqualsOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
