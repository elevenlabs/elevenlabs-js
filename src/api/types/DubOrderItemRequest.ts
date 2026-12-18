import * as core from '../../core';
import { MediaId } from './MediaId';

export interface DubOrderItemRequest {
  mediaId: MediaId;
  /** The language code of the source media (e.g. 'en', 'es'). */
  sourceLanguage: string;
  /** List of target language codes to dub the media into. */
  destinationLanguages: string[];
  /** Whether to generate captions for the dubbed outputs. */
  includeCaptions: boolean;
  /** Whether to generate captions for the source language. */
  includeSourceCaptions: boolean;
  /** Optional free-text instructions for the dubbing team. */
  instructions?: string;
  /** Whether captions should use SDH format, which includes descriptions for deaf and hard-of-hearing viewers. */
  captionsSdh?: boolean;
}
/**
 * zurg schema for the DubOrderItemRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubOrderItemRequest: core.serialization.Schema<any, DubOrderItemRequest> =
  core.serialization.object({
    mediaId: core.serialization.property('media_id', core.serialization.string()),
    sourceLanguage: core.serialization.property('source_language', core.serialization.string()),
    destinationLanguages: core.serialization.property(
      'destination_languages',
      core.serialization.list(core.serialization.string()),
    ),
    includeCaptions: core.serialization.property('include_captions', core.serialization.boolean()),
    includeSourceCaptions: core.serialization.property(
      'include_source_captions',
      core.serialization.boolean(),
    ),
    instructions: core.serialization.string().optional(),
    captionsSdh: core.serialization.property(
      'captions_sdh',
      core.serialization.boolean().optional(),
    ),
  });
export const dubOrderItemRequestResponse = dubOrderItemRequest;
export const dubOrderItemRequestRequest = dubOrderItemRequest;
