import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astAndOperatorNodeOutputRequest,
  astAndOperatorNodeOutputResponse,
} from '../../api/types/AstAndOperatorNodeOutput';
import type { AstAndOperatorNodeOutputType } from './AstAndOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstAndOperatorNodeOutput: core.serialization.Schema<
  AstAndOperatorNodeOutput.Raw,
  ElevenLabs.AstAndOperatorNodeOutput
> = astAndOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstAndOperatorNodeOutput.Raw,
  ElevenLabs.AstAndOperatorNodeOutput
>;

export declare namespace AstAndOperatorNodeOutput {
  export interface Raw {
    type: AstAndOperatorNodeOutputType.Raw;
    children: AstNodeOutput.Raw[];
  }
}
