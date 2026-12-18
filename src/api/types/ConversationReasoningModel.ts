import * as core from '../../core';

export interface ConversationReasoningModel {
  summary?: string;
  providerRedact?: boolean;
}
/**
 * zurg schema for the ConversationReasoningModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationReasoningModel: core.serialization.Schema<
  any,
  ConversationReasoningModel
> = core.serialization.object({
  summary: core.serialization.string().optional(),
  providerRedact: core.serialization.property(
    'provider_redact',
    core.serialization.boolean().optional(),
  ),
});
export const conversationReasoningModelResponse = conversationReasoningModel;
export const conversationReasoningModelRequest = conversationReasoningModel;
