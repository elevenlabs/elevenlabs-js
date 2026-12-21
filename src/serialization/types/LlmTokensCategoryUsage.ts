import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  llmTokensCategoryUsageRequest,
  llmTokensCategoryUsageResponse,
} from '../../api/types/LlmTokensCategoryUsage';

export const LlmTokensCategoryUsage: core.serialization.Schema<
  LlmTokensCategoryUsage.Raw,
  ElevenLabs.LlmTokensCategoryUsage
> = llmTokensCategoryUsageResponse;

export declare namespace LlmTokensCategoryUsage {
  export interface Raw {
    tokens?: number | null;
    price?: number | null;
  }
}
