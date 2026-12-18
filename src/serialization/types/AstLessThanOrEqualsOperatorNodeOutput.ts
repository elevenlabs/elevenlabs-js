import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astLessThanOrEqualsOperatorNodeOutputRequest,
  astLessThanOrEqualsOperatorNodeOutputResponse,
} from '../../api/types/AstLessThanOrEqualsOperatorNodeOutput';
import type { AstLessThanOrEqualsOperatorNodeOutputType } from './AstLessThanOrEqualsOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstLessThanOrEqualsOperatorNodeOutput: core.serialization.Schema<
  AstLessThanOrEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstLessThanOrEqualsOperatorNodeOutput
> = astLessThanOrEqualsOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstLessThanOrEqualsOperatorNodeOutput.Raw,
  ElevenLabs.AstLessThanOrEqualsOperatorNodeOutput
>;

export declare namespace AstLessThanOrEqualsOperatorNodeOutput {
  export interface Raw {
    type: AstLessThanOrEqualsOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
