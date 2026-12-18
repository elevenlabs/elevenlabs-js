import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOverrideOutputInputOverridesValueRequest,
  mcpToolConfigOverrideOutputInputOverridesValueResponse,
} from '../../api/types/McpToolConfigOverrideOutputInputOverridesValue';
import type { ConstantSchemaOverride as _ConstantSchemaOverride } from './ConstantSchemaOverride';
import type { DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride } from './DynamicVariableSchemaOverride';
import type { LlmSchemaOverride as _LlmSchemaOverride } from './LlmSchemaOverride';
import type { OmitSchemaOverride as _OmitSchemaOverride } from './OmitSchemaOverride';

export const McpToolConfigOverrideOutputInputOverridesValue: core.serialization.Schema<
  McpToolConfigOverrideOutputInputOverridesValue.Raw,
  ElevenLabs.McpToolConfigOverrideOutputInputOverridesValue
> = mcpToolConfigOverrideOutputInputOverridesValueResponse;

export declare namespace McpToolConfigOverrideOutputInputOverridesValue {
  export type Raw =
    | McpToolConfigOverrideOutputInputOverridesValue.Constant
    | McpToolConfigOverrideOutputInputOverridesValue.DynamicVariable
    | McpToolConfigOverrideOutputInputOverridesValue.Llm
    | McpToolConfigOverrideOutputInputOverridesValue.Omit;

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
