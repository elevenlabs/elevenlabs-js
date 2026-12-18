import * as core from '../../core';
import { CueOptionsRequest, cueOptionsRequest } from './CueOptionsRequest';
import { MediaId } from './MediaId';

export interface SubtitleOrderItemRequest {
  /** The IDs of the uploaded media files to generate subtitles for. */
  mediaIds: MediaId[];
  /** The language code of the source media (e.g. 'en', 'es'). */
  sourceLanguage: string;
  /** List of target language codes. Subtitles will be generated for each media file in each destination language. */
  destinationLanguages: string[];
  cueOptions?: CueOptionsRequest;
  /** Whether subtitles should use SDH format, which includes descriptions for deaf and hard-of-hearing viewers. */
  sdh?: boolean;
  /** Optional free-text instructions for the subtitling team. */
  instructions?: string;
}
/**
 * zurg schema for the SubtitleOrderItemRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitleOrderItemRequest: core.serialization.Schema<any, SubtitleOrderItemRequest> =
  core.serialization.object({
    mediaIds: core.serialization.property(
      'media_ids',
      core.serialization.list(core.serialization.string()),
    ),
    sourceLanguage: core.serialization.property('source_language', core.serialization.string()),
    destinationLanguages: core.serialization.property(
      'destination_languages',
      core.serialization.list(core.serialization.string()),
    ),
    cueOptions: core.serialization.property(
      'cue_options',
      core.serialization.lazy(() => cueOptionsRequest).optional(),
    ),
    sdh: core.serialization.boolean().optional(),
    instructions: core.serialization.string().optional(),
  });
export const subtitleOrderItemRequestResponse = subtitleOrderItemRequest;
export const subtitleOrderItemRequestRequest = subtitleOrderItemRequest;
