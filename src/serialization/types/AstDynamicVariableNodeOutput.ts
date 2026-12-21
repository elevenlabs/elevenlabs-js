import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  astDynamicVariableNodeOutputRequest,
  astDynamicVariableNodeOutputResponse,
} from '../../api/types/AstDynamicVariableNodeOutput';
import type { AstDynamicVariableNodeOutputType } from './AstDynamicVariableNodeOutputType';

export const AstDynamicVariableNodeOutput: core.serialization.Schema<
  AstDynamicVariableNodeOutput.Raw,
  ElevenLabs.AstDynamicVariableNodeOutput
> = astDynamicVariableNodeOutputResponse as unknown as core.serialization.Schema<
  AstDynamicVariableNodeOutput.Raw,
  ElevenLabs.AstDynamicVariableNodeOutput
>;

export declare namespace AstDynamicVariableNodeOutput {
  export interface Raw {
    type: AstDynamicVariableNodeOutputType.Raw;
    name: string;
  }
}
