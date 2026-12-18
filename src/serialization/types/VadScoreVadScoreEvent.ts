import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  vadScoreVadScoreEventRequest,
  vadScoreVadScoreEventResponse,
} from '../../api/types/VadScoreVadScoreEvent';

export const VadScoreVadScoreEvent: core.serialization.Schema<
  VadScoreVadScoreEvent.Raw,
  ElevenLabs.VadScoreVadScoreEvent
> = vadScoreVadScoreEventResponse;

export declare namespace VadScoreVadScoreEvent {
  export interface Raw {
    vad_score: number;
  }
}
