import * as core from '../../core';
import { Llm, llm } from './Llm';
import { LlmReasoningEffort, llmReasoningEffort } from './LlmReasoningEffort';
import { LlmServiceTier, llmServiceTier } from './LlmServiceTier';
import { LlmDeprecationInfoModel, llmDeprecationInfoModel } from './LlmDeprecationInfoModel';
import {
  RegionalProcessingSurchargeInfo,
  regionalProcessingSurchargeInfo,
} from './RegionalProcessingSurchargeInfo';

export interface LlmInfoModel {
  llm: Llm;
  /** Whether this is a pinned checkpoint version of a model rather than a top-level alias. */
  isCheckpoint: boolean;
  /** Maximum number of output tokens the model can generate. */
  maxTokensLimit: number;
  /** Maximum number of input context tokens the model supports. */
  maxContextLimit: number;
  /** Whether the model supports image file inputs during conversations. */
  supportsImageInput: boolean;
  /** Whether the model supports document (PDF) file inputs during conversations. */
  supportsDocumentInput: boolean;
  /** Whether the model supports calling multiple tools in parallel. */
  supportsParallelToolCalls: boolean;
  /** Available reasoning effort levels for this model. Null if the model does not support configurable reasoning. */
  availableReasoningEfforts?: LlmReasoningEffort[];
  /** Available service tiers for this model. Always includes at least the standard tier. */
  availableServiceTiers: LlmServiceTier[];
  /** Deprecation information if this model is deprecated or scheduled for deprecation. Null if the model is not affected. */
  deprecationInfo?: LlmDeprecationInfoModel;
  /** Regional processing surcharge details if this model has additional costs in the current deployment region. Null if no surcharge applies. */
  regionalProcessingSurcharge?: RegionalProcessingSurchargeInfo;
}
/**
 * zurg schema for the LlmInfoModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmInfoModel: core.serialization.Schema<any, LlmInfoModel> = core.serialization.object(
  {
    llm: core.serialization.lazy(() => llm),
    isCheckpoint: core.serialization.property('is_checkpoint', core.serialization.boolean()),
    maxTokensLimit: core.serialization.property('max_tokens_limit', core.serialization.number()),
    maxContextLimit: core.serialization.property('max_context_limit', core.serialization.number()),
    supportsImageInput: core.serialization.property(
      'supports_image_input',
      core.serialization.boolean(),
    ),
    supportsDocumentInput: core.serialization.property(
      'supports_document_input',
      core.serialization.boolean(),
    ),
    supportsParallelToolCalls: core.serialization.property(
      'supports_parallel_tool_calls',
      core.serialization.boolean(),
    ),
    availableReasoningEfforts: core.serialization.property(
      'available_reasoning_efforts',
      core.serialization.list(core.serialization.lazy(() => llmReasoningEffort)).optional(),
    ),
    availableServiceTiers: core.serialization.property(
      'available_service_tiers',
      core.serialization.list(core.serialization.lazy(() => llmServiceTier)),
    ),
    deprecationInfo: core.serialization.property(
      'deprecation_info',
      core.serialization.lazy(() => llmDeprecationInfoModel).optional(),
    ),
    regionalProcessingSurcharge: core.serialization.property(
      'regional_processing_surcharge',
      core.serialization.lazy(() => regionalProcessingSurchargeInfo).optional(),
    ),
  },
);
export const llmInfoModelResponse = llmInfoModel;
export const llmInfoModelRequest = llmInfoModel;
