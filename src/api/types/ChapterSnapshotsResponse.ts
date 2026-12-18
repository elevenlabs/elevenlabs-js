import * as core from '../../core';
import { ChapterSnapshotResponse, chapterSnapshotResponse } from './ChapterSnapshotResponse';

export interface ChapterSnapshotsResponse {
  /** List of chapter snapshots. */
  snapshots: ChapterSnapshotResponse[];
}
/**
 * zurg schema for the ChapterSnapshotsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterSnapshotsResponse: core.serialization.Schema<any, ChapterSnapshotsResponse> =
  core.serialization.object({
    snapshots: core.serialization.list(core.serialization.lazy(() => chapterSnapshotResponse)),
  });
export const chapterSnapshotsResponseResponse = chapterSnapshotsResponse;
export const chapterSnapshotsResponseRequest = chapterSnapshotsResponse;
