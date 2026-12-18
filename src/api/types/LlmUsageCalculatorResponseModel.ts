import * as core from '../../core';
import {
  LlmUsageCalculatorLlmResponseModel,
  llmUsageCalculatorLlmResponseModel,
} from './LlmUsageCalculatorLlmResponseModel';

export interface LlmUsageCalculatorResponseModel {
  llmPrices: LlmUsageCalculatorLlmResponseModel[];
}
/**
 * zurg schema for the LlmUsageCalculatorResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmUsageCalculatorResponseModel: core.serialization.Schema<
  any,
  LlmUsageCalculatorResponseModel
> = core.serialization.object({
  llmPrices: core.serialization.property(
    'llm_prices',
    core.serialization.list(core.serialization.lazy(() => llmUsageCalculatorLlmResponseModel)),
  ),
});
export const llmUsageCalculatorResponseModelResponse = llmUsageCalculatorResponseModel;
export const llmUsageCalculatorResponseModelRequest = llmUsageCalculatorResponseModel;
