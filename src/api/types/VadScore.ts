import * as core from '../../core';
import { VadScoreVadScoreEvent, vadScoreVadScoreEvent } from './VadScoreVadScoreEvent';
import { VadScoreType, vadScoreType } from './VadScoreType';

export interface VadScore {
  vadScoreEvent: VadScoreVadScoreEvent;
  type?: VadScoreType;
}
/**
 * zurg schema for the VadScore model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const vadScore: core.serialization.Schema<any, VadScore> = core.serialization.object({
  vadScoreEvent: core.serialization.property(
    'vad_score_event',
    core.serialization.lazy(() => vadScoreVadScoreEvent),
  ),
  type: core.serialization.lazy(() => vadScoreType).optional(),
});
export const vadScoreResponse = vadScore;
export const vadScoreRequest = vadScore;
