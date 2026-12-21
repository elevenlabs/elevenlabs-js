import * as core from '../../core';
import {
  DubbingPartialTranscriptMessageType,
  dubbingPartialTranscriptMessageType,
} from './DubbingPartialTranscriptMessageType';

export interface DubbingPartialTranscript {
  messageType: 'partial_transcript';
  text: string;
}
/**
 * zurg schema for the DubbingPartialTranscript model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingPartialTranscript: core.serialization.Schema<any, DubbingPartialTranscript> =
  core.serialization.object({
    text: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, DubbingPartialTranscript>;
export const dubbingPartialTranscriptResponse = dubbingPartialTranscript;
export const dubbingPartialTranscriptRequest = dubbingPartialTranscript;
