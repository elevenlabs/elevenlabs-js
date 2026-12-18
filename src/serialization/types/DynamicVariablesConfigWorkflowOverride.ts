import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dynamicVariablesConfigWorkflowOverrideRequest,
  dynamicVariablesConfigWorkflowOverrideResponse,
} from '../../api/types/DynamicVariablesConfigWorkflowOverride';

export const DynamicVariablesConfigWorkflowOverride: core.serialization.Schema<
  DynamicVariablesConfigWorkflowOverride.Raw,
  ElevenLabs.DynamicVariablesConfigWorkflowOverride
> = dynamicVariablesConfigWorkflowOverrideResponse;

export declare namespace DynamicVariablesConfigWorkflowOverride {
  export interface Raw {
    dynamic_variable_placeholders?: Record<string, unknown> | null;
  }
}
