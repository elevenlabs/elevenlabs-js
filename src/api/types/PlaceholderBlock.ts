import * as core from '../../core';

export interface PlaceholderBlock {
  key: string;
}
/**
 * zurg schema for the PlaceholderBlock model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const placeholderBlock: core.serialization.Schema<any, PlaceholderBlock> =
  core.serialization.object({
    key: core.serialization.string(),
  });
export const placeholderBlockResponse = placeholderBlock;
export const placeholderBlockRequest = placeholderBlock;
