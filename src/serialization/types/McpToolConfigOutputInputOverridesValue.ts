import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOutputInputOverridesValueRequest,
  mcpToolConfigOutputInputOverridesValueResponse,
} from '../../api/types/McpToolConfigOutputInputOverridesValue';
import type { ConstantSchemaOverride as _ConstantSchemaOverride } from './ConstantSchemaOverride';
import type { DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride } from './DynamicVariableSchemaOverride';
import type { LlmSchemaOverride as _LlmSchemaOverride } from './LlmSchemaOverride';
import type { OmitSchemaOverride as _OmitSchemaOverride } from './OmitSchemaOverride';

export const McpToolConfigOutputInputOverridesValue: core.serialization.Schema<
  McpToolConfigOutputInputOverridesValue.Raw,
  ElevenLabs.McpToolConfigOutputInputOverridesValue
> = mcpToolConfigOutputInputOverridesValueResponse;

export declare namespace McpToolConfigOutputInputOverridesValue {
  export type Raw =
    | McpToolConfigOutputInputOverridesValue.Constant
    | McpToolConfigOutputInputOverridesValue.DynamicVariable
    | McpToolConfigOutputInputOverridesValue.Llm
    | McpToolConfigOutputInputOverridesValue.Omit;

  export interface Constant extends _ConstantSchemaOverride.Raw {
    source: 'constant';
  }
  export interface DynamicVariable extends _DynamicVariableSchemaOverride.Raw {
    source: 'dynamic_variable';
  }
  export interface Llm extends _LlmSchemaOverride.Raw {
    source: 'llm';
  }
  export interface Omit extends _OmitSchemaOverride.Raw {
    source: 'omit';
  }
}
