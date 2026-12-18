import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterSnapshotsResponseRequest,
  chapterSnapshotsResponseResponse,
} from '../../api/types/ChapterSnapshotsResponse';
import type { ChapterSnapshotResponse } from './ChapterSnapshotResponse';

export const ChapterSnapshotsResponse: core.serialization.Schema<
  ChapterSnapshotsResponse.Raw,
  ElevenLabs.ChapterSnapshotsResponse
> = chapterSnapshotsResponseResponse;

export declare namespace ChapterSnapshotsResponse {
  export interface Raw {
    snapshots: ChapterSnapshotResponse.Raw[];
  }
}
