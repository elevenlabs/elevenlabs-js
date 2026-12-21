import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectSnapshotsResponseRequest,
  projectSnapshotsResponseResponse,
} from '../../api/types/ProjectSnapshotsResponse';
import type { ProjectSnapshotResponse } from './ProjectSnapshotResponse';

export const ProjectSnapshotsResponse: core.serialization.Schema<
  ProjectSnapshotsResponse.Raw,
  ElevenLabs.ProjectSnapshotsResponse
> = projectSnapshotsResponseResponse;

export declare namespace ProjectSnapshotsResponse {
  export interface Raw {
    snapshots: ProjectSnapshotResponse.Raw[];
  }
}
