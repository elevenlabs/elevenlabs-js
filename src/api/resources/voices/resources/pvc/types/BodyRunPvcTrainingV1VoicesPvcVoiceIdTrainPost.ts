import * as core from '../../../../../../core';

export interface BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost {
  /** The model ID to use for the conversion. */
  modelId?: string;
}
/**
 * zurg schema for the BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost: core.serialization.Schema<
  any,
  BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost
> = core.serialization.object({
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
});
export const bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostResponse =
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost;
export const bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest =
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost;
