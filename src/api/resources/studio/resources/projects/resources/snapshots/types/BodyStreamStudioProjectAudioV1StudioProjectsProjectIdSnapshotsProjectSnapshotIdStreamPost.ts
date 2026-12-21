import * as core from '../../../../../../../../core';

export interface BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost {
  /** Whether to convert the audio to mpeg format. */
  convertToMpeg?: boolean;
}
/**
 * zurg schema for the BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost: core.serialization.Schema<
  any,
  BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost
> = core.serialization.object({
  convertToMpeg: core.serialization.property(
    'convert_to_mpeg',
    core.serialization.boolean().optional(),
  ),
});
export const projectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostResponse =
  bodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost;
export const studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest =
  bodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost;
