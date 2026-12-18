import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterSnapshotExtendedResponseModelRequest,
  chapterSnapshotExtendedResponseModelResponse,
} from '../../api/types/ChapterSnapshotExtendedResponseModel';
import type { CharacterAlignmentModel } from './CharacterAlignmentModel';

export const ChapterSnapshotExtendedResponseModel: core.serialization.Schema<
  ChapterSnapshotExtendedResponseModel.Raw,
  ElevenLabs.ChapterSnapshotExtendedResponseModel
> = chapterSnapshotExtendedResponseModelResponse;

export declare namespace ChapterSnapshotExtendedResponseModel {
  export interface Raw {
    chapter_snapshot_id: string;
    project_id: string;
    chapter_id: string;
    created_at_unix: number;
    name: string;
    character_alignments: CharacterAlignmentModel.Raw[];
  }
}
