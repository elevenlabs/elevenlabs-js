import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astLessThanOperatorNodeOutputRequest,
  astLessThanOperatorNodeOutputResponse,
} from '../../api/types/AstLessThanOperatorNodeOutput';
import type { AstLessThanOperatorNodeOutputType } from './AstLessThanOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstLessThanOperatorNodeOutput: core.serialization.Schema<
  AstLessThanOperatorNodeOutput.Raw,
  ElevenLabs.AstLessThanOperatorNodeOutput
> = astLessThanOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstLessThanOperatorNodeOutput.Raw,
  ElevenLabs.AstLessThanOperatorNodeOutput
>;

export declare namespace AstLessThanOperatorNodeOutput {
  export interface Raw {
    type: AstLessThanOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
