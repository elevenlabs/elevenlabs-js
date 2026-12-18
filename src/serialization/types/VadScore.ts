import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { vadScoreRequest, vadScoreResponse } from '../../api/types/VadScore';
import type { VadScoreType } from './VadScoreType';
import type { VadScoreVadScoreEvent } from './VadScoreVadScoreEvent';

export const VadScore: core.serialization.Schema<VadScore.Raw, ElevenLabs.VadScore> =
  vadScoreResponse;

export declare namespace VadScore {
  export interface Raw {
    vad_score_event: VadScoreVadScoreEvent.Raw;
    type?: VadScoreType.Raw | null;
  }
}
