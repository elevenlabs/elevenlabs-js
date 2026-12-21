import * as core from '../../core';

export interface AllowlistItem {
  /** The hostname of the allowed origin */
  hostname: string;
}
/**
 * zurg schema for the AllowlistItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const allowlistItem: core.serialization.Schema<any, AllowlistItem> =
  core.serialization.object({
    hostname: core.serialization.string(),
  });
export const allowlistItemResponse = allowlistItem;
export const allowlistItemRequest = allowlistItem;
