import * as core from '../../core';
import { StaticAssetReferenceType, staticAssetReferenceType } from './StaticAssetReferenceType';

/**
 * An asset uploaded via the assets API.
 */
export interface StaticAssetReference {
  type: 'asset';
  /** The ID of an asset uploaded via the assets API (`POST /v1/assets`), as returned in that response's `asset_id`. */
  assetId: string;
}
/**
 * zurg schema for the StaticAssetReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const staticAssetReference: core.serialization.Schema<any, StaticAssetReference> =
  core.serialization.object({
    assetId: core.serialization.property('asset_id', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, StaticAssetReference>;
export const staticAssetReferenceResponse = staticAssetReference;
export const staticAssetReferenceRequest = staticAssetReference;
