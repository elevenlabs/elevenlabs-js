import * as core from '../../core';
import { ProjectSnapshotResponse, projectSnapshotResponse } from './ProjectSnapshotResponse';

export interface ProjectSnapshotsResponse {
  /** List of project snapshots. */
  snapshots: ProjectSnapshotResponse[];
}
/**
 * zurg schema for the ProjectSnapshotsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectSnapshotsResponse: core.serialization.Schema<any, ProjectSnapshotsResponse> =
  core.serialization.object({
    snapshots: core.serialization.list(core.serialization.lazy(() => projectSnapshotResponse)),
  });
export const projectSnapshotsResponseResponse = projectSnapshotsResponse;
export const projectSnapshotsResponseRequest = projectSnapshotsResponse;
