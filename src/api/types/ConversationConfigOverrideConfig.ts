import * as core from '../../core';

export interface ConversationConfigOverrideConfig {
  /** Whether to allow overriding the text_only field. */
  textOnly?: boolean;
  /** Whether to allow overriding the max_duration_seconds field. */
  maxDurationSeconds?: boolean;
}
/**
 * zurg schema for the ConversationConfigOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationConfigOverrideConfig: core.serialization.Schema<
  any,
  ConversationConfigOverrideConfig
> = core.serialization.object({
  textOnly: core.serialization.property('text_only', core.serialization.boolean().optional()),
  maxDurationSeconds: core.serialization.property(
    'max_duration_seconds',
    core.serialization.boolean().optional(),
  ),
});
export const conversationConfigOverrideConfigResponse = conversationConfigOverrideConfig;
export const conversationConfigOverrideConfigRequest = conversationConfigOverrideConfig;
