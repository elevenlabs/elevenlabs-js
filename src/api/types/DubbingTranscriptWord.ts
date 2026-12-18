import * as core from '../../core';
import {
  DubbingTranscriptCharacter,
  dubbingTranscriptCharacter,
} from './DubbingTranscriptCharacter';

export interface DubbingTranscriptWord {
  text?: string;
  wordType?: string;
  startS?: number;
  endS?: number;
  characters?: DubbingTranscriptCharacter[];
}
/**
 * zurg schema for the DubbingTranscriptWord model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptWord: core.serialization.Schema<any, DubbingTranscriptWord> =
  core.serialization.object({
    text: core.serialization.string().optional(),
    wordType: core.serialization.property('word_type', core.serialization.string().optional()),
    startS: core.serialization.property('start_s', core.serialization.number().optional()),
    endS: core.serialization.property('end_s', core.serialization.number().optional()),
    characters: core.serialization
      .list(core.serialization.lazy(() => dubbingTranscriptCharacter))
      .optional(),
  });
export const dubbingTranscriptWordResponse = dubbingTranscriptWord;
export const dubbingTranscriptWordRequest = dubbingTranscriptWord;
