import * as core from '../../core';
import { SearchStrategy, searchStrategy } from './SearchStrategy';

export interface KnowledgeBaseToolConfig {
  enabledStrategies?: SearchStrategy[];
}
/**
 * zurg schema for the KnowledgeBaseToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseToolConfig: core.serialization.Schema<any, KnowledgeBaseToolConfig> =
  core.serialization.object({
    enabledStrategies: core.serialization.property(
      'enabled_strategies',
      core.serialization.list(core.serialization.lazy(() => searchStrategy)).optional(),
    ),
  });
export const knowledgeBaseToolConfigResponse = knowledgeBaseToolConfig;
export const knowledgeBaseToolConfigRequest = knowledgeBaseToolConfig;
