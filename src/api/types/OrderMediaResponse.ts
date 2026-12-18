import * as core from '../../core';
import { MediaId } from './MediaId';

export interface OrderMediaResponse {
  mediaId: MediaId;
  /** The original filename of the uploaded media. */
  name: string;
  /** The MIME type of the media file (e.g. 'video/mp4'). */
  contentType: string;
  /** The detected or declared language of the media, if available. */
  language?: string;
  /** A time-limited URL to download the media file. */
  signedUrl: string;
}
/**
 * zurg schema for the OrderMediaResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const orderMediaResponse: core.serialization.Schema<any, OrderMediaResponse> =
  core.serialization.object({
    mediaId: core.serialization.property('media_id', core.serialization.string()),
    name: core.serialization.string(),
    contentType: core.serialization.property('content_type', core.serialization.string()),
    language: core.serialization.string().optional(),
    signedUrl: core.serialization.property('signed_url', core.serialization.string()),
  });
export const orderMediaResponseResponse = orderMediaResponse;
export const orderMediaResponseRequest = orderMediaResponse;
