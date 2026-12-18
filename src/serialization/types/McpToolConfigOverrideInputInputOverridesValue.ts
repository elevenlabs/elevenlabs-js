import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  mcpToolConfigOverrideInputInputOverridesValueRequest,
  mcpToolConfigOverrideInputInputOverridesValueResponse,
} from '../../api/types/McpToolConfigOverrideInputInputOverridesValue';
import type { ConstantSchemaOverride as _ConstantSchemaOverride } from './ConstantSchemaOverride';
import type { DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride } from './DynamicVariableSchemaOverride';
import type { LlmSchemaOverride as _LlmSchemaOverride } from './LlmSchemaOverride';
import type { OmitSchemaOverride as _OmitSchemaOverride } from './OmitSchemaOverride';

export const McpToolConfigOverrideInputInputOverridesValue: core.serialization.Schema<
  McpToolConfigOverrideInputInputOverridesValue.Raw,
  ElevenLabs.McpToolConfigOverrideInputInputOverridesValue
> = mcpToolConfigOverrideInputInputOverridesValueResponse;

export declare namespace McpToolConfigOverrideInputInputOverridesValue {
  export type Raw =
    | McpToolConfigOverrideInputInputOverridesValue.Constant
    | McpToolConfigOverrideInputInputOverridesValue.DynamicVariable
    | McpToolConfigOverrideInputInputOverridesValue.Llm
    | McpToolConfigOverrideInputInputOverridesValue.Omit;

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
