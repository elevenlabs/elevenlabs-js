import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astGreaterThanOperatorNodeOutputRequest,
  astGreaterThanOperatorNodeOutputResponse,
} from '../../api/types/AstGreaterThanOperatorNodeOutput';
import type { AstGreaterThanOperatorNodeOutputType } from './AstGreaterThanOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstGreaterThanOperatorNodeOutput: core.serialization.Schema<
  AstGreaterThanOperatorNodeOutput.Raw,
  ElevenLabs.AstGreaterThanOperatorNodeOutput
> = astGreaterThanOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstGreaterThanOperatorNodeOutput.Raw,
  ElevenLabs.AstGreaterThanOperatorNodeOutput
>;

export declare namespace AstGreaterThanOperatorNodeOutput {
  export interface Raw {
    type: AstGreaterThanOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
