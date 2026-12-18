import * as core from '../../../../../../../../../../core';

export interface BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost {
  /** Whether to convert the audio to mpeg format. */
  convertToMpeg?: boolean;
}
/**
 * zurg schema for the BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost: core.serialization.Schema<
  any,
  BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost
> = core.serialization.object({
  convertToMpeg: core.serialization.property(
    'convert_to_mpeg',
    core.serialization.boolean().optional(),
  ),
});
export const v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostResponse =
  bodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost;
export const v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest =
  bodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost;
