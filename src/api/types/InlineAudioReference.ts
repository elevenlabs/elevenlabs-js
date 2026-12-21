import * as core from '../../core';
import { InlineAudioReferenceType, inlineAudioReferenceType } from './InlineAudioReferenceType';
import {
  InlineAudioReferenceMimeType,
  inlineAudioReferenceMimeType,
} from './InlineAudioReferenceMimeType';

/**
 * Audio passed inline as base64. The audio is stored as an ephemeral
asset with no guaranteed retention: it may be deleted at any time after
the generation completes. To keep an input and reuse it across
generations, upload it via the assets API (`POST /v1/assets`) and pass
an `asset` reference instead.
 */
export interface InlineAudioReference {
  type: 'inline_base64';
  /** The media file's bytes, base64-encoded (standard alphabet). Up to 25MB decoded. */
  contentBase64: string;
  /** The MIME type of the encoded audio. */
  mimeType: InlineAudioReferenceMimeType;
}
/**
 * zurg schema for the InlineAudioReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const inlineAudioReference: core.serialization.Schema<any, InlineAudioReference> =
  core.serialization.object({
    contentBase64: core.serialization.property('content_base64', core.serialization.string()),
    mimeType: core.serialization.property(
      'mime_type',
      core.serialization.lazy(() => inlineAudioReferenceMimeType),
    ),
  }) as unknown as core.serialization.Schema<any, InlineAudioReference>;
export const inlineAudioReferenceResponse = inlineAudioReference;
export const inlineAudioReferenceRequest = inlineAudioReference;
