import * as core from '../../core';
import {
  DubbingTranscriptUtterance,
  dubbingTranscriptUtterance,
} from './DubbingTranscriptUtterance';

export interface DubbingTranscript {
  language: string;
  utterances: DubbingTranscriptUtterance[];
}
/**
 * zurg schema for the DubbingTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscript: core.serialization.Schema<any, DubbingTranscript> =
  core.serialization.object({
    language: core.serialization.string(),
    utterances: core.serialization.list(core.serialization.lazy(() => dubbingTranscriptUtterance)),
  });
export const dubbingTranscriptResponse = dubbingTranscript;
export const dubbingTranscriptRequest = dubbingTranscript;
