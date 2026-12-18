import * as core from '../../core';

export interface WordTimestamp {
  word: string;
  startMs: number;
  endMs: number;
}
/**
 * zurg schema for the WordTimestamp model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const wordTimestamp: core.serialization.Schema<any, WordTimestamp> =
  core.serialization.object({
    word: core.serialization.string(),
    startMs: core.serialization.property('start_ms', core.serialization.number()),
    endMs: core.serialization.property('end_ms', core.serialization.number()),
  });
export const wordTimestampResponse = wordTimestamp;
export const wordTimestampRequest = wordTimestamp;
