import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { llmServiceTier } from '../../api/types/LlmServiceTier';

export const LlmServiceTier: core.serialization.Schema<
  LlmServiceTier.Raw,
  ElevenLabs.LlmServiceTier
> = llmServiceTier;

export declare namespace LlmServiceTier {
  export type Raw = 'standard' | 'fast';
}
