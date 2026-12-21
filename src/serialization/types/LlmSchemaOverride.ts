import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmSchemaOverrideRequest,
  llmSchemaOverrideResponse,
} from '../../api/types/LlmSchemaOverride';

export const LlmSchemaOverride: core.serialization.Schema<
  LlmSchemaOverride.Raw,
  ElevenLabs.LlmSchemaOverride
> = llmSchemaOverrideResponse;

export declare namespace LlmSchemaOverride {
  export interface Raw {
    prompt?: string | null;
  }
}
