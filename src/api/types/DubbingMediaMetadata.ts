import * as core from '../../core';

export interface DubbingMediaMetadata {
  /** The content type of the media. */
  contentType: string;
  /** The duration of the media in seconds. */
  duration: number;
}
/**
 * zurg schema for the DubbingMediaMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingMediaMetadata: core.serialization.Schema<any, DubbingMediaMetadata> =
  core.serialization.object({
    contentType: core.serialization.property('content_type', core.serialization.string()),
    duration: core.serialization.number(),
  });
export const dubbingMediaMetadataResponse = dubbingMediaMetadata;
export const dubbingMediaMetadataRequest = dubbingMediaMetadata;
