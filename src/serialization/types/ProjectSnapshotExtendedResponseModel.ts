import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectSnapshotExtendedResponseModelRequest,
  projectSnapshotExtendedResponseModelResponse,
} from '../../api/types/ProjectSnapshotExtendedResponseModel';
import type { CharacterAlignmentModel } from './CharacterAlignmentModel';

export const ProjectSnapshotExtendedResponseModel: core.serialization.Schema<
  ProjectSnapshotExtendedResponseModel.Raw,
  ElevenLabs.ProjectSnapshotExtendedResponseModel
> = projectSnapshotExtendedResponseModelResponse;

export declare namespace ProjectSnapshotExtendedResponseModel {
  export interface Raw {
    project_snapshot_id: string;
    project_id: string;
    created_at_unix: number;
    name: string;
    audio_upload?: Record<string, unknown> | null;
    zip_upload?: Record<string, unknown> | null;
    character_alignments: CharacterAlignmentModel.Raw[];
    audio_duration_secs: number;
  }
}
