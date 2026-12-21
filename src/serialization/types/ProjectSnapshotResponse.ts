import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectSnapshotResponseRequest,
  projectSnapshotResponseResponse,
} from '../../api/types/ProjectSnapshotResponse';

export const ProjectSnapshotResponse: core.serialization.Schema<
  ProjectSnapshotResponse.Raw,
  ElevenLabs.ProjectSnapshotResponse
> = projectSnapshotResponseResponse;

export declare namespace ProjectSnapshotResponse {
  export interface Raw {
    project_snapshot_id: string;
    project_id: string;
    created_at_unix: number;
    name: string;
    audio_upload?: Record<string, unknown> | null;
    zip_upload?: Record<string, unknown> | null;
  }
}
