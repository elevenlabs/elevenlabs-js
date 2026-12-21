import * as core from '../../../../core';

export interface BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost {
  /** Name to use for the created voice. */
  voiceName: string;
  /** Description to use for the created voice. */
  voiceDescription: string;
  /** The generated_voice_id to create; obtain it from POST /v1/text-to-voice/design, POST /v1/text-to-voice/:voice_id/remix, or the response headers when generating previews. */
  generatedVoiceId: string;
  /** Optional, metadata to add to the created voice. Defaults to None. */
  labels?: Record<string, string>;
  /** List of voice ids that the user has played but not selected. Used for RLHF. */
  playedNotSelectedVoiceIds?: string[];
}
/**
 * zurg schema for the BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost: core.serialization.Schema<
  any,
  BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost
> = core.serialization.object({
  voiceName: core.serialization.property('voice_name', core.serialization.string()),
  voiceDescription: core.serialization.property('voice_description', core.serialization.string()),
  generatedVoiceId: core.serialization.property('generated_voice_id', core.serialization.string()),
  labels: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  playedNotSelectedVoiceIds: core.serialization.property(
    'played_not_selected_voice_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
});
export const bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse =
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost;
export const bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest =
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost;
