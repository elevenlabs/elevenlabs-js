import * as core from '../../core';
import { DubbingTranscriptWord, dubbingTranscriptWord } from './DubbingTranscriptWord';

export interface DubbingTranscriptUtterance {
  text?: string;
  speakerId?: string;
  startS?: number;
  endS?: number;
  words?: DubbingTranscriptWord[];
}
/**
 * zurg schema for the DubbingTranscriptUtterance model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptUtterance: core.serialization.Schema<
  any,
  DubbingTranscriptUtterance
> = core.serialization.object({
  text: core.serialization.string().optional(),
  speakerId: core.serialization.property('speaker_id', core.serialization.string().optional()),
  startS: core.serialization.property('start_s', core.serialization.number().optional()),
  endS: core.serialization.property('end_s', core.serialization.number().optional()),
  words: core.serialization.list(core.serialization.lazy(() => dubbingTranscriptWord)).optional(),
});
export const dubbingTranscriptUtteranceResponse = dubbingTranscriptUtterance;
export const dubbingTranscriptUtteranceRequest = dubbingTranscriptUtterance;
