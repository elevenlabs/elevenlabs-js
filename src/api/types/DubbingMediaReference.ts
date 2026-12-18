import * as core from '../../core';

export interface DubbingMediaReference {
  src: string;
  contentType: string;
  bucketName: string;
  randomPathSlug: string;
  durationSecs: number;
  isAudio: boolean;
  url: string;
}
/**
 * zurg schema for the DubbingMediaReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingMediaReference: core.serialization.Schema<any, DubbingMediaReference> =
  core.serialization.object({
    src: core.serialization.string(),
    contentType: core.serialization.property('content_type', core.serialization.string()),
    bucketName: core.serialization.property('bucket_name', core.serialization.string()),
    randomPathSlug: core.serialization.property('random_path_slug', core.serialization.string()),
    durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
    isAudio: core.serialization.property('is_audio', core.serialization.boolean()),
    url: core.serialization.string(),
  });
export const dubbingMediaReferenceResponse = dubbingMediaReference;
export const dubbingMediaReferenceRequest = dubbingMediaReference;
