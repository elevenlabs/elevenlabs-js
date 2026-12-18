import * as core from '../../core';
import { SearchStrategy, searchStrategy } from './SearchStrategy';

export interface KnowledgeBaseToolInfo {
  /** Search strategies exposed to the model. Must be non-empty. */
  enabledStrategies?: SearchStrategy[];
}
/**
 * zurg schema for the KnowledgeBaseToolInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseToolInfo: core.serialization.Schema<any, KnowledgeBaseToolInfo> =
  core.serialization.object({
    enabledStrategies: core.serialization.property(
      'enabled_strategies',
      core.serialization.list(core.serialization.lazy(() => searchStrategy)).optional(),
    ),
  });
export const knowledgeBaseToolInfoResponse = knowledgeBaseToolInfo;
export const knowledgeBaseToolInfoRequest = knowledgeBaseToolInfo;
