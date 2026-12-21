import * as core from '../../core';

export interface LanguageDetectionToolConfig {
  /** If no language switch happens in the first 2 user turns, later attempts fail and the conversation stays in the current language. If the language switches during those turns, later switching stays available. Enable to reduce the possibility of false switching. */
  onlyAtConversationStart?: boolean;
}
/**
 * zurg schema for the LanguageDetectionToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languageDetectionToolConfig: core.serialization.Schema<
  any,
  LanguageDetectionToolConfig
> = core.serialization.object({
  onlyAtConversationStart: core.serialization.property(
    'only_at_conversation_start',
    core.serialization.boolean().optional(),
  ),
});
export const languageDetectionToolConfigResponse = languageDetectionToolConfig;
export const languageDetectionToolConfigRequest = languageDetectionToolConfig;
