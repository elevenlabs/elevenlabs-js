import * as core from '../../../../../../core';
import { LlmServiceTier, llmServiceTier } from '../../../../../types/LlmServiceTier';

export interface LlmUsageCalculatorPublicRequestModel {
  /** Length of the prompt in characters. */
  promptLength: number;
  /** Pages of content in PDF documents or URLs in the agent's knowledge base. */
  numberOfPages: number;
  /** Whether RAG is enabled. */
  ragEnabled: boolean;
  /** Service tier to price against. Only affects models that offer the tier; others fall back to their standard price. */
  serviceTier?: LlmServiceTier;
}
/**
 * zurg schema for the LlmUsageCalculatorPublicRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmUsageCalculatorPublicRequestModel: core.serialization.Schema<
  any,
  LlmUsageCalculatorPublicRequestModel
> = core.serialization.object({
  promptLength: core.serialization.property('prompt_length', core.serialization.number()),
  numberOfPages: core.serialization.property('number_of_pages', core.serialization.number()),
  ragEnabled: core.serialization.property('rag_enabled', core.serialization.boolean()),
  serviceTier: core.serialization.property(
    'service_tier',
    core.serialization.lazy(() => llmServiceTier).optional(),
  ),
});
export const llmUsageCalculatorPublicRequestModelResponse = llmUsageCalculatorPublicRequestModel;
export const llmUsageCalculatorPublicRequestModelRequest = llmUsageCalculatorPublicRequestModel;
