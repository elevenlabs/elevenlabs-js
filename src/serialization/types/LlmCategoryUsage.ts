import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmCategoryUsageRequest,
  llmCategoryUsageResponse,
} from '../../api/types/LlmCategoryUsage';
import type { LlmUsageOutput } from './LlmUsageOutput';

export const LlmCategoryUsage: core.serialization.Schema<
  LlmCategoryUsage.Raw,
  ElevenLabs.LlmCategoryUsage
> = llmCategoryUsageResponse;

export declare namespace LlmCategoryUsage {
  export interface Raw {
    irreversible_generation?: LlmUsageOutput.Raw | null;
    initiated_generation?: LlmUsageOutput.Raw | null;
  }
}
