import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowToolLocatorSchemaOverridesValueRequest,
  workflowToolLocatorSchemaOverridesValueResponse,
} from '../../api/types/WorkflowToolLocatorSchemaOverridesValue';
import type { ConstantSchemaOverride as _ConstantSchemaOverride } from './ConstantSchemaOverride';
import type { DynamicVariableSchemaOverride as _DynamicVariableSchemaOverride } from './DynamicVariableSchemaOverride';
import type { LlmSchemaOverride as _LlmSchemaOverride } from './LlmSchemaOverride';
import type { OmitSchemaOverride as _OmitSchemaOverride } from './OmitSchemaOverride';

export const WorkflowToolLocatorSchemaOverridesValue: core.serialization.Schema<
  WorkflowToolLocatorSchemaOverridesValue.Raw,
  ElevenLabs.WorkflowToolLocatorSchemaOverridesValue
> = workflowToolLocatorSchemaOverridesValueResponse;

export declare namespace WorkflowToolLocatorSchemaOverridesValue {
  export type Raw =
    | WorkflowToolLocatorSchemaOverridesValue.Constant
    | WorkflowToolLocatorSchemaOverridesValue.DynamicVariable
    | WorkflowToolLocatorSchemaOverridesValue.Llm
    | WorkflowToolLocatorSchemaOverridesValue.Omit;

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
