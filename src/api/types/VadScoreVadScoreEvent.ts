import * as core from '../../core';

export interface VadScoreVadScoreEvent {
  vadScore: number;
}
/**
 * zurg schema for the VadScoreVadScoreEvent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const vadScoreVadScoreEvent: core.serialization.Schema<any, VadScoreVadScoreEvent> =
  core.serialization.object({
    vadScore: core.serialization.property('vad_score', core.serialization.number()),
  });
export const vadScoreVadScoreEventResponse = vadScoreVadScoreEvent;
export const vadScoreVadScoreEventRequest = vadScoreVadScoreEvent;
