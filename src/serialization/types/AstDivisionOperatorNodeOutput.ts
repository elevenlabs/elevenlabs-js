import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astDivisionOperatorNodeOutputRequest,
  astDivisionOperatorNodeOutputResponse,
} from '../../api/types/AstDivisionOperatorNodeOutput';
import type { AstDivisionOperatorNodeOutputType } from './AstDivisionOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstDivisionOperatorNodeOutput: core.serialization.Schema<
  AstDivisionOperatorNodeOutput.Raw,
  ElevenLabs.AstDivisionOperatorNodeOutput
> = astDivisionOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstDivisionOperatorNodeOutput.Raw,
  ElevenLabs.AstDivisionOperatorNodeOutput
>;

export declare namespace AstDivisionOperatorNodeOutput {
  export interface Raw {
    type: AstDivisionOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
