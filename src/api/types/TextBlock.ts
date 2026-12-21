import * as core from '../../core';

export interface TextBlock {
  value: string;
}
/**
 * zurg schema for the TextBlock model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textBlock: core.serialization.Schema<any, TextBlock> = core.serialization.object({
  value: core.serialization.string(),
});
export const textBlockResponse = textBlock;
export const textBlockRequest = textBlock;
