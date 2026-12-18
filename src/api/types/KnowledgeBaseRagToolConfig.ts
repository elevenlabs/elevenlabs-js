import * as core from '../../core';

export type KnowledgeBaseRagToolConfig = {};
/**
 * zurg schema for the KnowledgeBaseRagToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseRagToolConfig: core.serialization.Schema<
  any,
  KnowledgeBaseRagToolConfig
> = core.serialization.object({});
export const knowledgeBaseRagToolConfigResponse = knowledgeBaseRagToolConfig;
export const knowledgeBaseRagToolConfigRequest = knowledgeBaseRagToolConfig;
