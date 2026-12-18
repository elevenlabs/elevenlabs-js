import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astDynamicVariableNodeOutputType } from '../../api/types/AstDynamicVariableNodeOutputType';

export const AstDynamicVariableNodeOutputType: core.serialization.Schema<
  AstDynamicVariableNodeOutputType.Raw,
  ElevenLabs.AstDynamicVariableNodeOutputType
> = astDynamicVariableNodeOutputType;

export declare namespace AstDynamicVariableNodeOutputType {
  export type Raw = 'dynamic_variable';
}
