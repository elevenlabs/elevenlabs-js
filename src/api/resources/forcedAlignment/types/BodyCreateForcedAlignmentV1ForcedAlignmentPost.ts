import * as core from '../../../../core';

export interface BodyCreateForcedAlignmentV1ForcedAlignmentPost {
  /** The file to align. All major audio formats are supported. The file size must be less than 1GB. */
  file: core.file.Uploadable;
  /** The text to align with the audio. The input text can be in any format, however diarization is not supported at this time. */
  text: string;
}
/**
 * zurg schema for the BodyCreateForcedAlignmentV1ForcedAlignmentPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateForcedAlignmentV1ForcedAlignmentPost: core.serialization.Schema<
  any,
  BodyCreateForcedAlignmentV1ForcedAlignmentPost
> = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  text: core.serialization.string(),
});
export const bodyCreateForcedAlignmentV1ForcedAlignmentPostResponse =
  bodyCreateForcedAlignmentV1ForcedAlignmentPost;
export const bodyCreateForcedAlignmentV1ForcedAlignmentPostRequest =
  bodyCreateForcedAlignmentV1ForcedAlignmentPost;
