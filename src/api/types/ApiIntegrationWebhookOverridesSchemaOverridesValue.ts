import * as core from '../../core';
import {
  ConstantSchemaOverride as _ConstantSchemaOverride,
  constantSchemaOverride,
} from './ConstantSchemaOverride';
import {
  DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride,
  dynamicVariableSchemaOverride,
} from './DynamicVariableSchemaOverride';
import { LlmSchemaOverride as _LlmSchemaOverride, llmSchemaOverride } from './LlmSchemaOverride';
import {
  OmitSchemaOverride as _OmitSchemaOverride,
  omitSchemaOverride,
} from './OmitSchemaOverride';

export type ApiIntegrationWebhookOverridesSchemaOverridesValue =
  | ApiIntegrationWebhookOverridesSchemaOverridesValue.Constant
  | ApiIntegrationWebhookOverridesSchemaOverridesValue.DynamicVariable
  | ApiIntegrationWebhookOverridesSchemaOverridesValue.Llm
  | ApiIntegrationWebhookOverridesSchemaOverridesValue.Omit;

export namespace ApiIntegrationWebhookOverridesSchemaOverridesValue {
  export interface Constant extends _ConstantSchemaOverride {
    source: 'constant';
  }
  export interface DynamicVariable extends _DynamicVariableSchemaOverride {
    source: 'dynamic_variable';
  }
  export interface Llm extends _LlmSchemaOverride {
    source: 'llm';
  }
  export interface Omit extends _OmitSchemaOverride {
    source: 'omit';
  }
}

export const apiIntegrationWebhookOverridesSchemaOverridesValue: core.serialization.Schema<
  any,
  ApiIntegrationWebhookOverridesSchemaOverridesValue
> = core.serialization.union(core.serialization.discriminant('source', 'source'), {
  constant: core.serialization.lazyObject(
    () => constantSchemaOverride as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  dynamic_variable: core.serialization.lazyObject(
    () => dynamicVariableSchemaOverride as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  llm: core.serialization.lazyObject(
    () => llmSchemaOverride as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  omit: core.serialization.lazyObject(
    () => omitSchemaOverride as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const apiIntegrationWebhookOverridesSchemaOverridesValueResponse =
  apiIntegrationWebhookOverridesSchemaOverridesValue;
export const apiIntegrationWebhookOverridesSchemaOverridesValueRequest =
  apiIntegrationWebhookOverridesSchemaOverridesValue;
