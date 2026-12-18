import * as core from '../../core';
import { MediaId } from './MediaId';

export interface TranscriptionOrderItemRequest {
  /** The IDs of the uploaded media files to transcribe. */
  mediaIds: MediaId[];
  /** The language code of the source media (e.g. 'en', 'es'). */
  sourceLanguage: string;
  /** Whether to transcribe every word exactly, including filler words. */
  verbatim?: boolean;
  /** Optional free-text instructions for the transcription team. */
  instructions?: string;
}
/**
 * zurg schema for the TranscriptionOrderItemRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transcriptionOrderItemRequest: core.serialization.Schema<
  any,
  TranscriptionOrderItemRequest
> = core.serialization.object({
  mediaIds: core.serialization.property(
    'media_ids',
    core.serialization.list(core.serialization.string()),
  ),
  sourceLanguage: core.serialization.property('source_language', core.serialization.string()),
  verbatim: core.serialization.boolean().optional(),
  instructions: core.serialization.string().optional(),
});
export const transcriptionOrderItemRequestResponse = transcriptionOrderItemRequest;
export const transcriptionOrderItemRequestRequest = transcriptionOrderItemRequest;
