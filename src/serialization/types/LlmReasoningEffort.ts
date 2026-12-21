import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmReasoningEffort } from '../../api/types/LlmReasoningEffort';

export const LlmReasoningEffort: core.serialization.Schema<
  LlmReasoningEffort.Raw,
  ElevenLabs.LlmReasoningEffort
> = llmReasoningEffort;

export declare namespace LlmReasoningEffort {
  export type Raw = 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';
}
