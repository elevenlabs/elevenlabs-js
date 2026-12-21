import * as core from '../../core';
import {
  TranslatePartialTranscriptMessageType,
  translatePartialTranscriptMessageType,
} from './TranslatePartialTranscriptMessageType';

export interface TranslatePartialTranscript {
  messageType: 'partial_transcript';
  text: string;
  /** The language of the speech so far in the current segment. Null until the text is long enough to tell and the same language has been seen on consecutive partials. The final transcript's language_code is authoritative. */
  languageCode?: string;
}
/**
 * zurg schema for the TranslatePartialTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const translatePartialTranscript: core.serialization.Schema<
  any,
  TranslatePartialTranscript
> = core.serialization.object({
  text: core.serialization.string(),
  languageCode: core.serialization.property(
    'language_code',
    core.serialization.string().optional(),
  ),
}) as unknown as core.serialization.Schema<any, TranslatePartialTranscript>;
export const translatePartialTranscriptResponse = translatePartialTranscript;
export const translatePartialTranscriptRequest = translatePartialTranscript;
