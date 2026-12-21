import * as core from '../../core';
import {
  SubtitlingFinalTranscriptMessageType,
  subtitlingFinalTranscriptMessageType,
} from './SubtitlingFinalTranscriptMessageType';

export interface SubtitlingFinalTranscript {
  messageType: 'final_transcript';
  text: string;
  /** The detected language of the segment's speech, as an ISO 639 code (for example `en`, `zh` or `yue`), detected the same way as the realtime speech-to-text `language_code`. Null when the language could not be determined. */
  languageCode?: string;
}
/**
 * zurg schema for the SubtitlingFinalTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingFinalTranscript: core.serialization.Schema<any, SubtitlingFinalTranscript> =
  core.serialization.object({
    text: core.serialization.string(),
    languageCode: core.serialization.property(
      'language_code',
      core.serialization.string().optional(),
    ),
  }) as unknown as core.serialization.Schema<any, SubtitlingFinalTranscript>;
export const subtitlingFinalTranscriptResponse = subtitlingFinalTranscript;
export const subtitlingFinalTranscriptRequest = subtitlingFinalTranscript;
