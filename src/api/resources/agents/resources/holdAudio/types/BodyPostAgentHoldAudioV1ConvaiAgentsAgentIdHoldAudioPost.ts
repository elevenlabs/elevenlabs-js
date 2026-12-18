import * as core from '../../../../../../core';

export interface BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost {
  /** An MP3 or WAV file played on loop to callers waiting in the agent's concurrency wait queue. Maximum size 40 MB, maximum duration 180 seconds. */
  holdAudioFile: core.file.Uploadable;
}
/**
 * zurg schema for the BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost: core.serialization.Schema<
  any,
  BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost
> = core.serialization.object({
  holdAudioFile: core.serialization.property(
    'hold_audio_file',
    core.serialization.unknown() as unknown as core.serialization.Schema<
      core.file.Uploadable,
      core.file.Uploadable
    >,
  ),
});
export const bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostResponse =
  bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost;
export const bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostRequest =
  bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost;
