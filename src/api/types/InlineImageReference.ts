import * as core from '../../core';
import { InlineImageReferenceType, inlineImageReferenceType } from './InlineImageReferenceType';
import {
  InlineImageReferenceMimeType,
  inlineImageReferenceMimeType,
} from './InlineImageReferenceMimeType';

/**
 * An image passed inline as base64. The image is stored as an ephemeral
asset with no guaranteed retention: it may be deleted at any time after
the generation completes. To keep an input and reuse it across
generations, upload it via the assets API (`POST /v1/assets`) and pass
an `asset` reference instead.
 */
export interface InlineImageReference {
  type: 'inline_base64';
  /** The media file's bytes, base64-encoded (standard alphabet). Up to 25MB decoded. */
  contentBase64: string;
  /** The MIME type of the encoded image. */
  mimeType: InlineImageReferenceMimeType;
}
/**
 * zurg schema for the InlineImageReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inlineImageReference: core.serialization.Schema<any, InlineImageReference> =
  core.serialization.object({
    contentBase64: core.serialization.property('content_base64', core.serialization.string()),
    mimeType: core.serialization.property(
      'mime_type',
      core.serialization.lazy(() => inlineImageReferenceMimeType),
    ),
  }) as unknown as core.serialization.Schema<any, InlineImageReference>;
export const inlineImageReferenceResponse = inlineImageReference;
export const inlineImageReferenceRequest = inlineImageReference;
