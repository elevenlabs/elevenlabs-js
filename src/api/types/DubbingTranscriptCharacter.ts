import * as core from '../../core';

export interface DubbingTranscriptCharacter {
  text?: string;
  startS?: number;
  endS?: number;
}
/**
 * zurg schema for the DubbingTranscriptCharacter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptCharacter: core.serialization.Schema<
  any,
  DubbingTranscriptCharacter
> = core.serialization.object({
  text: core.serialization.string().optional(),
  startS: core.serialization.property('start_s', core.serialization.number().optional()),
  endS: core.serialization.property('end_s', core.serialization.number().optional()),
});
export const dubbingTranscriptCharacterResponse = dubbingTranscriptCharacter;
export const dubbingTranscriptCharacterRequest = dubbingTranscriptCharacter;
