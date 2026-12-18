import * as core from '../../core';

export interface PromptAgentDbModel {
  tools?: unknown;
}
/**
 * zurg schema for the PromptAgentDbModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const promptAgentDbModel: core.serialization.Schema<any, PromptAgentDbModel> =
  core.serialization.object({
    tools: core.serialization.unknown().optional(),
  });
export const promptAgentDbModelResponse = promptAgentDbModel;
export const promptAgentDbModelRequest = promptAgentDbModel;
