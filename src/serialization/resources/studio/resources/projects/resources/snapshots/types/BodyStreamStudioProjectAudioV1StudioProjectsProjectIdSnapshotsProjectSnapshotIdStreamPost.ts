import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  projectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostResponse,
  studioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostRequest,
} from '../../../../../../../../api/resources/studio/resources/projects/resources/snapshots/types/BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost';

export const BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost: core.serialization.Schema<
  BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost.Raw,
  ElevenLabs.studio.projects.snapshots.BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost
> = projectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPostResponse;

export declare namespace BodyStreamStudioProjectAudioV1StudioProjectsProjectIdSnapshotsProjectSnapshotIdStreamPost {
  export interface Raw {
    convert_to_mpeg?: boolean | null;
  }
}
