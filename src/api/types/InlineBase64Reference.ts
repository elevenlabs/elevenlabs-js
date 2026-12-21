import * as core from '../../core';
import { InlineBase64ReferenceType, inlineBase64ReferenceType } from './InlineBase64ReferenceType';
import {
  InlineBase64ReferenceMimeType,
  inlineBase64ReferenceMimeType,
} from './InlineBase64ReferenceMimeType';

/**
 * Media passed inline as base64. Stored as an ephemeral asset with no
guaranteed retention. To keep an input and reuse it, upload via
``POST /v1/assets`` and pass an ``asset`` reference instead.
 */
export interface InlineBase64Reference {
  type: 'inline_base64';
  /** The media file's bytes, base64-encoded (standard alphabet). Up to 25MB decoded. */
  contentBase64: string;
  /** The MIME type of the encoded media. */
  mimeType: InlineBase64ReferenceMimeType;
}
/**
 * zurg schema for the InlineBase64Reference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inlineBase64Reference: core.serialization.Schema<any, InlineBase64Reference> =
  core.serialization.object({
    contentBase64: core.serialization.property('content_base64', core.serialization.string()),
    mimeType: core.serialization.property(
      'mime_type',
      core.serialization.lazy(() => inlineBase64ReferenceMimeType),
    ),
  }) as unknown as core.serialization.Schema<any, InlineBase64Reference>;
export const inlineBase64ReferenceResponse = inlineBase64Reference;
export const inlineBase64ReferenceRequest = inlineBase64Reference;
