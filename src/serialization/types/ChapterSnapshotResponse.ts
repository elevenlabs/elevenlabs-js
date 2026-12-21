import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterSnapshotResponseRequest,
  chapterSnapshotResponseResponse,
} from '../../api/types/ChapterSnapshotResponse';

export const ChapterSnapshotResponse: core.serialization.Schema<
  ChapterSnapshotResponse.Raw,
  ElevenLabs.ChapterSnapshotResponse
> = chapterSnapshotResponseResponse;

export declare namespace ChapterSnapshotResponse {
  export interface Raw {
    chapter_snapshot_id: string;
    project_id: string;
    chapter_id: string;
    created_at_unix: number;
    name: string;
  }
}
