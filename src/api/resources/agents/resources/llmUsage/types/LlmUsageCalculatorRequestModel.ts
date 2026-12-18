import * as core from '../../../../../../core';
import { LlmServiceTier, llmServiceTier } from '../../../../../types/LlmServiceTier';

export interface LlmUsageCalculatorRequestModel {
  /** Length of the prompt in characters. */
  promptLength?: number;
  /** Pages of content in pdf documents OR urls in agent's Knowledge Base. */
  numberOfPages?: number;
  /** Whether RAG is enabled. */
  ragEnabled?: boolean;
  /** Service tier to price against. Only affects models that offer the tier; others fall back to their standard price. */
  serviceTier?: LlmServiceTier;
}
/**
 * zurg schema for the LlmUsageCalculatorRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmUsageCalculatorRequestModel: core.serialization.Schema<
  any,
  LlmUsageCalculatorRequestModel
> = core.serialization.object({
  promptLength: core.serialization.property(
    'prompt_length',
    core.serialization.number().optional(),
  ),
  numberOfPages: core.serialization.property(
    'number_of_pages',
    core.serialization.number().optional(),
  ),
  ragEnabled: core.serialization.property('rag_enabled', core.serialization.boolean().optional()),
  serviceTier: core.serialization.property(
    'service_tier',
    core.serialization.lazy(() => llmServiceTier).optional(),
  ),
});
export const llmUsageCalculatorRequestModelResponse = llmUsageCalculatorRequestModel;
export const llmUsageCalculatorRequestModelRequest = llmUsageCalculatorRequestModel;
