import * as core from '../../../../core';

export interface BodyUploadAssetV1AssetsPost {
  /** The file to upload. */
  asset: core.file.Uploadable;
  /** Display name for the asset. */
  name: string;
}
/**
 * zurg schema for the BodyUploadAssetV1AssetsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUploadAssetV1AssetsPost: core.serialization.Schema<
  any,
  BodyUploadAssetV1AssetsPost
> = core.serialization.object({
  asset: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  name: core.serialization.string(),
});
export const bodyUploadAssetV1AssetsPostResponse = bodyUploadAssetV1AssetsPost;
export const bodyUploadAssetV1AssetsPostRequest = bodyUploadAssetV1AssetsPost;
