import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astOrOperatorNodeOutputRequest,
  astOrOperatorNodeOutputResponse,
} from '../../api/types/AstOrOperatorNodeOutput';
import type { AstNodeOutput } from './AstNodeOutput';
import type { AstOrOperatorNodeOutputType } from './AstOrOperatorNodeOutputType';

export const AstOrOperatorNodeOutput: core.serialization.Schema<
  AstOrOperatorNodeOutput.Raw,
  ElevenLabs.AstOrOperatorNodeOutput
> = astOrOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstOrOperatorNodeOutput.Raw,
  ElevenLabs.AstOrOperatorNodeOutput
>;

export declare namespace AstOrOperatorNodeOutput {
  export interface Raw {
    type: AstOrOperatorNodeOutputType.Raw;
    children: AstNodeOutput.Raw[];
  }
}
