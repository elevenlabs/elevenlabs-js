import * as core from '../../core';
import { CharacterAlignmentModel, characterAlignmentModel } from './CharacterAlignmentModel';

export interface ChapterSnapshotExtendedResponseModel {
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
  characterAlignments: CharacterAlignmentModel[];
}
/**
 * zurg schema for the ChapterSnapshotExtendedResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterSnapshotExtendedResponseModel: core.serialization.Schema<
  any,
  ChapterSnapshotExtendedResponseModel
> = core.serialization.object({
  chapterSnapshotId: core.serialization.property(
    'chapter_snapshot_id',
    core.serialization.string(),
  ),
  projectId: core.serialization.property('project_id', core.serialization.string()),
  chapterId: core.serialization.property('chapter_id', core.serialization.string()),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
  name: core.serialization.string(),
  characterAlignments: core.serialization.property(
    'character_alignments',
    core.serialization.list(core.serialization.lazy(() => characterAlignmentModel)),
  ),
});
export const chapterSnapshotExtendedResponseModelResponse = chapterSnapshotExtendedResponseModel;
export const chapterSnapshotExtendedResponseModelRequest = chapterSnapshotExtendedResponseModel;
