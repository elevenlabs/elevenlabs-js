import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  apiIntegrationWebhookOverridesSchemaOverridesValueRequest,
  apiIntegrationWebhookOverridesSchemaOverridesValueResponse,
} from '../../api/types/ApiIntegrationWebhookOverridesSchemaOverridesValue';
import type { ConstantSchemaOverride as _ConstantSchemaOverride } from './ConstantSchemaOverride';
import type { DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride } from './DynamicVariableSchemaOverride';
import type { LlmSchemaOverride as _LlmSchemaOverride } from './LlmSchemaOverride';
import type { OmitSchemaOverride as _OmitSchemaOverride } from './OmitSchemaOverride';

export const ApiIntegrationWebhookOverridesSchemaOverridesValue: core.serialization.Schema<
  ApiIntegrationWebhookOverridesSchemaOverridesValue.Raw,
  ElevenLabs.ApiIntegrationWebhookOverridesSchemaOverridesValue
> = apiIntegrationWebhookOverridesSchemaOverridesValueResponse;

export declare namespace ApiIntegrationWebhookOverridesSchemaOverridesValue {
  export type Raw =
    | ApiIntegrationWebhookOverridesSchemaOverridesValue.Constant
    | ApiIntegrationWebhookOverridesSchemaOverridesValue.DynamicVariable
    | ApiIntegrationWebhookOverridesSchemaOverridesValue.Llm
    | ApiIntegrationWebhookOverridesSchemaOverridesValue.Omit;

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
