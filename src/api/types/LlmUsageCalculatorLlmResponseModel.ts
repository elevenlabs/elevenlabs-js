import * as core from '../../core';
import { Llm, llm } from './Llm';

export interface LlmUsageCalculatorLlmResponseModel {
  llm: Llm;
  pricePerMinute: number;
  pricePerMessage: number;
}
/**
 * zurg schema for the LlmUsageCalculatorLlmResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmUsageCalculatorLlmResponseModel: core.serialization.Schema<
  any,
  LlmUsageCalculatorLlmResponseModel
> = core.serialization.object({
  llm: core.serialization.lazy(() => llm),
  pricePerMinute: core.serialization.property('price_per_minute', core.serialization.number()),
  pricePerMessage: core.serialization.property('price_per_message', core.serialization.number()),
});
export const llmUsageCalculatorLlmResponseModelResponse = llmUsageCalculatorLlmResponseModel;
export const llmUsageCalculatorLlmResponseModelRequest = llmUsageCalculatorLlmResponseModel;
