import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dynamicVariableSchemaOverrideRequest,
  dynamicVariableSchemaOverrideResponse,
} from '../../api/types/DynamicVariableSchemaOverride';

export const DynamicVariableSchemaOverride: core.serialization.Schema<
  DynamicVariableSchemaOverride.Raw,
  ElevenLabs.DynamicVariableSchemaOverride
> = dynamicVariableSchemaOverrideResponse;

export declare namespace DynamicVariableSchemaOverride {
  export interface Raw {
    dynamic_variable: string;
  }
}
