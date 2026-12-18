import * as core from '../../core';

export interface ProjectSnapshotResponse {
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
}
/**
 * zurg schema for the ProjectSnapshotResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectSnapshotResponse: core.serialization.Schema<any, ProjectSnapshotResponse> =
  core.serialization.object({
    projectSnapshotId: core.serialization.property(
      'project_snapshot_id',
      core.serialization.string(),
    ),
    projectId: core.serialization.property('project_id', core.serialization.string()),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    name: core.serialization.string(),
    audioUpload: core.serialization.property(
      'audio_upload',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
    zipUpload: core.serialization.property(
      'zip_upload',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
  });
export const projectSnapshotResponseResponse = projectSnapshotResponse;
export const projectSnapshotResponseRequest = projectSnapshotResponse;
