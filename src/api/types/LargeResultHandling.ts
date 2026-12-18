import * as core from '../../core';

export interface LargeResultHandling {
  enabled: boolean;
  /** Results longer than this many characters reach the agent in text conversations as a preview it can read from; if not set, the default for the model is used. */
  maxTextResultLength?: number;
  /** Results longer than this many characters reach the agent in voice conversations as a preview it can read from; if not set, the default for the model is used. */
  maxVoiceResultLength?: number;
}
/**
 * zurg schema for the LargeResultHandling model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const largeResultHandling: core.serialization.Schema<any, LargeResultHandling> =
  core.serialization.object({
    enabled: core.serialization.boolean(),
    maxTextResultLength: core.serialization.property(
      'max_text_result_length',
      core.serialization.number().optional(),
    ),
    maxVoiceResultLength: core.serialization.property(
      'max_voice_result_length',
      core.serialization.number().optional(),
    ),
  });
export const largeResultHandlingResponse = largeResultHandling;
export const largeResultHandlingRequest = largeResultHandling;
