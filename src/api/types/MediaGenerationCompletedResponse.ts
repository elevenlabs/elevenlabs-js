import * as core from '../../core';
import {
  MediaGenerationCompletedResponseStatus,
  mediaGenerationCompletedResponseStatus,
} from './MediaGenerationCompletedResponseStatus';

/**
 * A completed media generation and its output.
 */
export interface MediaGenerationCompletedResponse {
  /** The unique identifier of the generation. */
  id: string;
  /** The lifecycle status of the generation. */
  status: 'completed';
  /** A signed URL to download the generated media from. It expires about an hour after this response is returned; fetch the generation again for a fresh URL. */
  contentUrl: string;
  /** The MIME type of the generated media. */
  contentMimeType: string;
}
/**
 * zurg schema for the MediaGenerationCompletedResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const mediaGenerationCompletedResponse: core.serialization.Schema<
  any,
  MediaGenerationCompletedResponse
> = core.serialization.object({
  id: core.serialization.string(),
  contentUrl: core.serialization.property('content_url', core.serialization.string()),
  contentMimeType: core.serialization.property('content_mime_type', core.serialization.string()),
}) as unknown as core.serialization.Schema<any, MediaGenerationCompletedResponse>;
export const mediaGenerationCompletedResponseResponse = mediaGenerationCompletedResponse;
export const mediaGenerationCompletedResponseRequest = mediaGenerationCompletedResponse;
