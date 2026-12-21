import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  openAiTracingConfigurationRequest,
  openAiTracingConfigurationResponse,
} from '../../api/types/OpenAiTracingConfiguration';

export const OpenAiTracingConfiguration: core.serialization.Schema<
  OpenAiTracingConfiguration.Raw,
  ElevenLabs.OpenAiTracingConfiguration
> = openAiTracingConfigurationResponse;

export declare namespace OpenAiTracingConfiguration {
  export interface Raw {
    group_id?: string | null;
    workflow_name?: string | null;
    metadata?: Record<string, unknown> | null;
  }
}
