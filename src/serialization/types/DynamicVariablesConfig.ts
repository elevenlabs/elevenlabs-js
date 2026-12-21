import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dynamicVariablesConfigRequest,
  dynamicVariablesConfigResponse,
} from '../../api/types/DynamicVariablesConfig';

export const DynamicVariablesConfig: core.serialization.Schema<
  DynamicVariablesConfig.Raw,
  ElevenLabs.DynamicVariablesConfig
> = dynamicVariablesConfigResponse;

export declare namespace DynamicVariablesConfig {
  export interface Raw {
    dynamic_variable_placeholders?: Record<string, unknown> | null;
  }
}
