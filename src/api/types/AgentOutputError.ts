import * as core from '../../core';

export interface AgentOutputError {
  type: string;
  code: string;
  message: string;
}
/**
 * zurg schema for the AgentOutputError model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentOutputError: core.serialization.Schema<any, AgentOutputError> =
  core.serialization.object({
    type: core.serialization.string(),
    code: core.serialization.string(),
    message: core.serialization.string(),
  });
export const agentOutputErrorResponse = agentOutputError;
export const agentOutputErrorRequest = agentOutputError;
