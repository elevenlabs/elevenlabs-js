import * as core from '../../core';
import { CharacterAlignmentModel, characterAlignmentModel } from './CharacterAlignmentModel';

export interface ProjectSnapshotExtendedResponseModel {
  /** The ID of the project snapshot. */
  projectSnapshotId: string;
  /** The ID of the project. */
  projectId: string;
  /** The creation date of the project snapshot. */
  createdAtUnix: number;
  /** The name of the project snapshot. */
  name: string;
  /** (Deprecated) */
  audioUpload?: Record<string, unknown>;
  /** (Deprecated) */
  zipUpload?: Record<string, unknown>;
  characterAlignments: CharacterAlignmentModel[];
  /** The total duration of the audio in seconds. */
  audioDurationSecs: number;
}
/**
 * zurg schema for the ProjectSnapshotExtendedResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectSnapshotExtendedResponseModel: core.serialization.Schema<
  any,
  ProjectSnapshotExtendedResponseModel
> = core.serialization.object({
  projectSnapshotId: core.serialization.property(
    'project_snapshot_id',
    core.serialization.string(),
  ),
  projectId: core.serialization.property('project_id', core.serialization.string()),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  name: core.serialization.string(),
  audioUpload: core.serialization.property(
    'audio_upload',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  zipUpload: core.serialization.property(
    'zip_upload',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  characterAlignments: core.serialization.property(
    'character_alignments',
    core.serialization.list(core.serialization.lazy(() => characterAlignmentModel)),
  ),
  audioDurationSecs: core.serialization.property(
    'audio_duration_secs',
    core.serialization.number(),
  ),
});
export const projectSnapshotExtendedResponseModelResponse = projectSnapshotExtendedResponseModel;
export const projectSnapshotExtendedResponseModelRequest = projectSnapshotExtendedResponseModel;
