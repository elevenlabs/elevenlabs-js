import * as core from '../../core';
import { AssetResponse, assetResponse } from './AssetResponse';

/**
 * One page of the workspace's assets, most recently created first.
 */
export interface AssetListResponse {
  /** List of Asset objects. */
  assets: AssetResponse[];
  /** Pass as `cursor` to fetch the next page. `null` if there are no more results. */
  nextCursor?: string;
  /** Whether there are more results to fetch. */
  hasMore?: boolean;
}
/**
 * zurg schema for the AssetListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const assetListResponse: core.serialization.Schema<any, AssetListResponse> =
  core.serialization.object({
    assets: core.serialization.list(core.serialization.lazy(() => assetResponse)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  });
export const assetListResponseResponse = assetListResponse;
export const assetListResponseRequest = assetListResponse;
