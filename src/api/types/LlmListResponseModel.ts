import * as core from '../../core';
import { LlmInfoModel, llmInfoModel } from './LlmInfoModel';
import { LlmDeprecationConfigModel, llmDeprecationConfigModel } from './LlmDeprecationConfigModel';

export interface LlmListResponseModel {
  /** List of all available LLM models that can be used with agents. */
  llms: LlmInfoModel[];
  defaultDeprecationConfig: LlmDeprecationConfigModel;
}
/**
 * zurg schema for the LlmListResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmListResponseModel: core.serialization.Schema<any, LlmListResponseModel> =
  core.serialization.object({
    llms: core.serialization.list(core.serialization.lazy(() => llmInfoModel)),
    defaultDeprecationConfig: core.serialization.property(
      'default_deprecation_config',
      core.serialization.lazy(() => llmDeprecationConfigModel),
    ),
  });
export const llmListResponseModelResponse = llmListResponseModel;
export const llmListResponseModelRequest = llmListResponseModel;
