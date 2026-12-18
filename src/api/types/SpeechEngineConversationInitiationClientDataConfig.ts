import * as core from '../../core';

export interface SpeechEngineConversationInitiationClientDataConfig {
  /** Whether the first message can be overridden by the client */
  firstMessage?: boolean;
}
/**
 * zurg schema for the SpeechEngineConversationInitiationClientDataConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineConversationInitiationClientDataConfig: core.serialization.Schema<
  any,
  SpeechEngineConversationInitiationClientDataConfig
> = core.serialization.object({
  firstMessage: core.serialization.property(
    'first_message',
    core.serialization.boolean().optional(),
  ),
});
export const speechEngineConversationInitiationClientDataConfigResponse =
  speechEngineConversationInitiationClientDataConfig;
export const speechEngineConversationInitiationClientDataConfigRequest =
  speechEngineConversationInitiationClientDataConfig;
