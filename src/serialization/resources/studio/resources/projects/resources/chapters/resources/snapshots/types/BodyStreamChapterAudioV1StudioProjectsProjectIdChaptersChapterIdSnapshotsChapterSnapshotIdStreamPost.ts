import type * as ElevenLabs from '../../../../../../../../../../api';
import * as core from '../../../../../../../../../../core';
import {
  v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostRequest,
  v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostResponse,
} from '../../../../../../../../../../api/resources/studio/resources/projects/resources/chapters/resources/snapshots/types/BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost';

export const BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost: core.serialization.Schema<
  BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost.Raw,
  ElevenLabs.studio.projects.chapters.snapshots.BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost
> = v1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPostResponse;

export declare namespace BodyStreamChapterAudioV1StudioProjectsProjectIdChaptersChapterIdSnapshotsChapterSnapshotIdStreamPost {
  export interface Raw {
    convert_to_mpeg?: boolean | null;
  }
}
