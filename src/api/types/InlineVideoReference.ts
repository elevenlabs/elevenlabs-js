import * as core from '../../core';
import { InlineVideoReferenceType, inlineVideoReferenceType } from './InlineVideoReferenceType';
import {
  InlineVideoReferenceMimeType,
  inlineVideoReferenceMimeType,
} from './InlineVideoReferenceMimeType';

/**
 * A video passed inline as base64. The video is stored as an ephemeral
asset with no guaranteed retention: it may be deleted at any time after
the generation completes. To keep an input and reuse it across
generations, upload it via the assets API (`POST /v1/assets`) and pass
an `asset` reference instead.
 */
export interface InlineVideoReference {
  type: 'inline_base64';
  /** The media file's bytes, base64-encoded (standard alphabet). Up to 25MB decoded. */
  contentBase64: string;
  /** The MIME type of the encoded video. */
  mimeType: InlineVideoReferenceMimeType;
}
/**
 * zurg schema for the InlineVideoReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inlineVideoReference: core.serialization.Schema<any, InlineVideoReference> =
  core.serialization.object({
    contentBase64: core.serialization.property('content_base64', core.serialization.string()),
    mimeType: core.serialization.property(
      'mime_type',
      core.serialization.lazy(() => inlineVideoReferenceMimeType),
    ),
  }) as unknown as core.serialization.Schema<any, InlineVideoReference>;
export const inlineVideoReferenceResponse = inlineVideoReference;
export const inlineVideoReferenceRequest = inlineVideoReference;
