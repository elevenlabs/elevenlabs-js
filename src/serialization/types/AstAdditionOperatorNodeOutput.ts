import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astAdditionOperatorNodeOutputRequest,
  astAdditionOperatorNodeOutputResponse,
} from '../../api/types/AstAdditionOperatorNodeOutput';
import type { AstAdditionOperatorNodeOutputType } from './AstAdditionOperatorNodeOutputType';
import type { AstNodeOutput } from './AstNodeOutput';

export const AstAdditionOperatorNodeOutput: core.serialization.Schema<
  AstAdditionOperatorNodeOutput.Raw,
  ElevenLabs.AstAdditionOperatorNodeOutput
> = astAdditionOperatorNodeOutputResponse as unknown as core.serialization.Schema<
  AstAdditionOperatorNodeOutput.Raw,
  ElevenLabs.AstAdditionOperatorNodeOutput
>;

export declare namespace AstAdditionOperatorNodeOutput {
  export interface Raw {
    type: AstAdditionOperatorNodeOutputType.Raw;
    left: AstNodeOutput.Raw;
    right: AstNodeOutput.Raw;
  }
}
