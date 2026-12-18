import * as core from '../../core';

export interface ProjectVideoThumbnailSheetResponseModel {
  startThumbnailIndex: number;
  thumbnailCount: number;
  signedCloudUrl: string;
}
/**
 * zurg schema for the ProjectVideoThumbnailSheetResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectVideoThumbnailSheetResponseModel: core.serialization.Schema<
  any,
  ProjectVideoThumbnailSheetResponseModel
> = core.serialization.object({
  startThumbnailIndex: core.serialization.property(
    'start_thumbnail_index',
    core.serialization.number(),
  ),
  thumbnailCount: core.serialization.property('thumbnail_count', core.serialization.number()),
  signedCloudUrl: core.serialization.property('signed_cloud_url', core.serialization.string()),
});
export const projectVideoThumbnailSheetResponseModelResponse =
  projectVideoThumbnailSheetResponseModel;
export const projectVideoThumbnailSheetResponseModelRequest =
  projectVideoThumbnailSheetResponseModel;
