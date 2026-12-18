import * as core from '../../core';

export interface AgentResponseAttachment {
  url: string;
  name: string;
  mimeType?: string;
}
/**
 * zurg schema for the AgentResponseAttachment model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentResponseAttachment: core.serialization.Schema<any, AgentResponseAttachment> =
  core.serialization.object({
    url: core.serialization.string(),
    name: core.serialization.string(),
    mimeType: core.serialization.property('mime_type', core.serialization.string().optional()),
  });
export const agentResponseAttachmentResponse = agentResponseAttachment;
export const agentResponseAttachmentRequest = agentResponseAttachment;
