import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astEqualsOperatorNodeOutputRequest,
  astEqualsOperatorNodeOutputResponse,
} from '../../api/types/AstEqualsOperatorNodeOutput';
import type { AstEqualsOperatorNodeOutputType } from './AstEqualsOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstEqualsOperatorNodeOutput: core.serialization.Schema<
  AstEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstEqualsOperatorNodeOutput
> = astEqualsOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstEqualsOperatorNodeOutput
>;

export declare namespace AstEqualsOperatorNodeOutput {
  export interface Raw {
    type: AstEqualsOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
