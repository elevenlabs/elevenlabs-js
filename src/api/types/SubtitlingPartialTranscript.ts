import * as core from '../../core';
import {
  SubtitlingPartialTranscriptMessageType,
  subtitlingPartialTranscriptMessageType,
} from './SubtitlingPartialTranscriptMessageType';

export interface SubtitlingPartialTranscript {
  messageType: 'partial_transcript';
  text: string;
  /** The language of the speech so far in the current segment. Null until the text is long enough to tell and the same language has been seen on consecutive partials. The final transcript's language_code is authoritative. */
  languageCode?: string;
}
/**
 * zurg schema for the SubtitlingPartialTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingPartialTranscript: core.serialization.Schema<
  any,
  SubtitlingPartialTranscript
> = core.serialization.object({
  text: core.serialization.string(),
  languageCode: core.serialization.property(
    'language_code',
    core.serialization.string().optional(),
  ),
}) as unknown as core.serialization.Schema<any, SubtitlingPartialTranscript>;
export const subtitlingPartialTranscriptResponse = subtitlingPartialTranscript;
export const subtitlingPartialTranscriptRequest = subtitlingPartialTranscript;
