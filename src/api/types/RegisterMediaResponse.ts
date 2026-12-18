import * as core from '../../core';
import { MediaId } from './MediaId';

export interface RegisterMediaResponse {
  mediaId: MediaId;
}
/**
 * zurg schema for the RegisterMediaResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const registerMediaResponse: core.serialization.Schema<any, RegisterMediaResponse> =
  core.serialization.object({
    mediaId: core.serialization.property('media_id', core.serialization.string()),
  });
export const registerMediaResponseResponse = registerMediaResponse;
export const registerMediaResponseRequest = registerMediaResponse;
