import * as core from '../../core';

/**
 * The public Asset object.
 */
export interface AssetResponse {
  /** Unique identifier for the asset. */
  assetId: string;
  /** Display name of the asset. */
  name: string;
  /** MIME type of the uploaded file (e.g. `audio/mpeg`). */
  mimeType: string;
  /** Unix timestamp (seconds) the asset was created. */
  createdAtUnix: number;
  /** Signed URL to fetch the asset's content. May be `null` if the asset has not finished processing. Do not rely on it being valid for more than 1 hour; fetch the asset again for a fresh URL. */
  contentUrl?: string;
}
/**
 * zurg schema for the AssetResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assetResponse: core.serialization.Schema<any, AssetResponse> =
  core.serialization.object({
    assetId: core.serialization.property('asset_id', core.serialization.string()),
    name: core.serialization.string(),
    mimeType: core.serialization.property('mime_type', core.serialization.string()),
    createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
    contentUrl: core.serialization.property('content_url', core.serialization.string().optional()),
  });
export const assetResponseResponse = assetResponse;
export const assetResponseRequest = assetResponse;
