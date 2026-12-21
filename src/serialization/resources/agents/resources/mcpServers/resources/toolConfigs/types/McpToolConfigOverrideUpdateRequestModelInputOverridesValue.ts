import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  mcpToolConfigOverrideUpdateRequestModelInputOverridesValueRequest,
  mcpToolConfigOverrideUpdateRequestModelInputOverridesValueResponse,
} from '../../../../../../../../api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideUpdateRequestModelInputOverridesValue';
import type { ConstantSchemaOverride as _ConstantSchemaOverride } from '../../../../../../../types/ConstantSchemaOverride';
import type { DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride } from '../../../../../../../types/DynamicVariableSchemaOverride';
import type { LlmSchemaOverride as _LlmSchemaOverride } from '../../../../../../../types/LlmSchemaOverride';
import type { OmitSchemaOverride as _OmitSchemaOverride } from '../../../../../../../types/OmitSchemaOverride';

export const McpToolConfigOverrideUpdateRequestModelInputOverridesValue: core.serialization.Schema<
  McpToolConfigOverrideUpdateRequestModelInputOverridesValue.Raw,
  ElevenLabs.agents.mcpServers.toolConfigs.McpToolConfigOverrideUpdateRequestModelInputOverridesValue
> = mcpToolConfigOverrideUpdateRequestModelInputOverridesValueResponse;

export declare namespace McpToolConfigOverrideUpdateRequestModelInputOverridesValue {
  export type Raw =
    | McpToolConfigOverrideUpdateRequestModelInputOverridesValue.Constant
    | McpToolConfigOverrideUpdateRequestModelInputOverridesValue.DynamicVariable
    | McpToolConfigOverrideUpdateRequestModelInputOverridesValue.Llm
    | McpToolConfigOverrideUpdateRequestModelInputOverridesValue.Omit;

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
