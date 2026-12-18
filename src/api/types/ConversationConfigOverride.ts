import * as core from '../../core';

export interface ConversationConfigOverride {
  /** If enabled audio will not be processed and only text will be used, use to avoid audio pricing. */
  textOnly?: boolean;
  /** The maximum duration of a conversation in seconds */
  maxDurationSeconds?: number;
}
/**
 * zurg schema for the ConversationConfigOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationConfigOverride: core.serialization.Schema<
  any,
  ConversationConfigOverride
> = core.serialization.object({
  textOnly: core.serialization.property('text_only', core.serialization.boolean().optional()),
  maxDurationSeconds: core.serialization.property(
    'max_duration_seconds',
    core.serialization.number().optional(),
  ),
});
export const conversationConfigOverrideResponse = conversationConfigOverride;
export const conversationConfigOverrideRequest = conversationConfigOverride;
