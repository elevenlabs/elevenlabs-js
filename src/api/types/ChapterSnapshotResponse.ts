import * as core from '../../core';

export interface ChapterSnapshotResponse {
  /** The ID of the chapter snapshot. */
  chapterSnapshotId: string;
  /** The ID of the project. */
  projectId: string;
  /** The ID of the chapter. */
  chapterId: string;
  /** The creation date of the chapter snapshot. */
  createdAtUnix: number;
  /** The name of the chapter snapshot. */
  name: string;
}
/**
 * zurg schema for the ChapterSnapshotResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterSnapshotResponse: core.serialization.Schema<any, ChapterSnapshotResponse> =
  core.serialization.object({
    chapterSnapshotId: core.serialization.property(
      'chapter_snapshot_id',
      core.serialization.string(),
    ),
    projectId: core.serialization.property('project_id', core.serialization.string()),
    chapterId: core.serialization.property('chapter_id', core.serialization.string()),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    name: core.serialization.string(),
  });
export const chapterSnapshotResponseResponse = chapterSnapshotResponse;
export const chapterSnapshotResponseRequest = chapterSnapshotResponse;
