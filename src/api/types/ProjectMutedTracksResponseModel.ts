import * as core from '../../core';

export interface ProjectMutedTracksResponseModel {
  /** List of chapter IDs that have muted tracks. */
  chapterIds: string[];
}
/**
 * zurg schema for the ProjectMutedTracksResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectMutedTracksResponseModel: core.serialization.Schema<
  any,
  ProjectMutedTracksResponseModel
> = core.serialization.object({
  chapterIds: core.serialization.property(
    'chapter_ids',
    core.serialization.list(core.serialization.string()),
  ),
});
export const projectMutedTracksResponseModelResponse = projectMutedTracksResponseModel;
export const projectMutedTracksResponseModelRequest = projectMutedTracksResponseModel;
